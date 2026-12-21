<?php
/* Receives the inquiry form (src/components/sections/InquiryForm.astro) and sends it
   to the office mailbox. Answers {"ok":true} or {"ok":false,"error":"..."}; without
   JavaScript it redirects back to the contact page. Contains no passwords: the mail goes
   through Hostinger's SMTP with the mailbox password from a file outside public_html
   (see smtpPassword), so it is signed (DKIM) and not marked as spam. Without that file,
   or if SMTP fails, it falls back to the hosting's own mail(). */

declare(strict_types=1);

const RECIPIENT = 'info@dachwerk.hr';
const MAX_PHOTOS = 5;
const MAX_PHOTO_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 18 * 1024 * 1024;
const MAX_PER_HOUR = 6;
const PHOTO_TYPES = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/webp' => 'webp'];
const PAGES = ['hr' => '/hr/kontakt/', 'de' => '/de/kontakt/'];
const ROOFS = ['flat' => 'Ravni krov', 'pitched' => 'Kosi krov', 'unsure' => 'Kupac nije siguran'];

function finish(int $status, array $answer): void
{
	$lang = ($_POST['lang'] ?? '') === 'de' ? 'de' : 'hr';
	if (strpos($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json') === false) {
		header('Location: ' . PAGES[$lang] . ($answer['ok'] ? '#poslano' : '#nije-poslano'), true, 303);
		exit;
	}
	http_response_code($status);
	header('Content-Type: application/json; charset=utf-8');
	header('Cache-Control: no-store');
	echo json_encode($answer);
	exit;
}

function fail(int $status, string $error): void
{
	finish($status, ['ok' => false, 'error' => $error]);
}

/* One line of text: no control characters, so nothing can be added to mail headers. */
function line(string $name, int $max): string
{
	$value = $_POST[$name] ?? '';
	if (!is_string($value)) {
		return '';
	}
	$value = preg_replace('/[\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
	return mb_substr(trim($value), 0, $max, 'UTF-8');
}

function text(string $name, int $max): string
{
	$value = $_POST[$name] ?? '';
	if (!is_string($value)) {
		return '';
	}
	$value = preg_replace('/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]+/u', '', $value) ?? '';
	return mb_substr(trim($value), 0, $max, 'UTF-8');
}

/* The mailbox login lives only on the server, never in the repository (it is public):
   domains/dachwerk.hr/upit-config.php, next to public_html, returning
   ['user' => 'office@dachwerk.hr', 'password' => '...']. info@ is only an alias of office@,
   so the form logs in as the real mailbox; without 'user' it tries RECIPIENT. */
function smtpLogin(): ?array
{
	$file = dirname(__DIR__, 2) . '/upit-config.php';
	if (!is_file($file)) {
		return null;
	}
	$config = include $file;
	if (!is_array($config) || !is_string($config['password'] ?? null) || $config['password'] === '') {
		return null;
	}
	$user = is_string($config['user'] ?? null) && $config['user'] !== '' ? $config['user'] : RECIPIENT;
	return ['user' => $user, 'password' => $config['password']];
}

/* Minimal SMTP over TLS with AUTH LOGIN; true once the server has accepted the message. */
function smtpSend(string $user, string $password, string $subject, string $body, array $headers): bool
{
	$socket = @stream_socket_client('ssl://smtp.hostinger.com:465', $errno, $error, 15);
	if (!$socket) {
		return false;
	}
	stream_set_timeout($socket, 20);
	$read = function () use ($socket): int {
		$code = 0;
		while (($reply = fgets($socket, 1024)) !== false) {
			$code = (int) substr($reply, 0, 3);
			if (strlen($reply) < 4 || $reply[3] !== '-') {
				break;
			}
		}
		return $code;
	};
	$say = function (string $command, int $expect) use ($socket, $read): bool {
		fwrite($socket, $command . "\r\n");
		return $read() === $expect;
	};

	$sent = $read() === 220
		&& $say('EHLO dachwerk.hr', 250)
		&& $say('AUTH LOGIN', 334)
		&& $say(base64_encode($user), 334)
		&& $say(base64_encode($password), 235)
		&& $say('MAIL FROM:<' . $user . '>', 250)
		&& $say('RCPT TO:<' . RECIPIENT . '>', 250)
		&& $say('DATA', 354);
	if ($sent) {
		$lines = ['To: ' . RECIPIENT, 'Subject: ' . $subject, 'Date: ' . date('r'), 'Message-ID: <' . bin2hex(random_bytes(12)) . '@dachwerk.hr>'];
		/* The sender must be the mailbox that logged in, or the server rejects or flags it. */
		$headers['From'] = 'DACHWERK web <' . $user . '>';
		foreach ($headers as $name => $value) {
			$lines[] = "$name: $value";
		}
		$data = preg_replace('/^\./m', '..', implode("\r\n", $lines) . "\r\n\r\n" . $body) ?? '';
		$sent = $say($data . "\r\n.", 250);
	}
	fwrite($socket, "QUIT\r\n");
	fclose($socket);
	return $sent;
}

/* Counts recent inquiries per visitor; only a hash of the address is kept. */
function tooMany(): bool
{
	$file = sys_get_temp_dir() . '/dachwerk-upit-' . hash('sha256', 'dachwerk' . ($_SERVER['REMOTE_ADDR'] ?? ''));
	$since = time() - 3600;
	$times = is_file($file) ? array_filter(array_map('intval', explode("\n", (string) file_get_contents($file))), fn ($time) => $time > $since) : [];
	if (count($times) >= MAX_PER_HOUR) {
		return true;
	}
	$times[] = time();
	@file_put_contents($file, implode("\n", $times), LOCK_EX);
	return false;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
	header('Allow: POST');
	fail(405, 'method');
}

$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && parse_url($origin, PHP_URL_HOST) !== explode(':', $_SERVER['HTTP_HOST'] ?? '')[0]) {
	fail(403, 'origin');
}

/* PHP drops the whole request when it is over post_max_size. */
if (!$_POST) {
	fail(413, 'size');
}

/* Hidden field that only bots fill in; they are told everything went well. */
if (line('website', 100) !== '') {
	finish(200, ['ok' => true]);
}

$name = line('name', 100);
$phone = line('phone', 40);
$email = line('email', 150);
$place = line('place', 120);
$area = line('area', 20);
$message = text('message', 4000);
$roof = ROOFS[line('roof', 10)] ?? 'Nije navedeno';
$lang = line('lang', 2) === 'de' ? 'de' : 'hr';

if ($name === '' || $place === '' || $message === '' || preg_match_all('/\d/', $phone) < 6) {
	fail(422, 'fields');
}
if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
	fail(422, 'fields');
}

$photos = [];
$total = 0;
$files = $_FILES['photos'] ?? null;
if ($files && is_array($files['error'])) {
	foreach ($files['error'] as $i => $error) {
		if ($error === UPLOAD_ERR_NO_FILE) {
			continue;
		}
		if ($error !== UPLOAD_ERR_OK || !is_uploaded_file($files['tmp_name'][$i])) {
			fail(422, 'photos');
		}
		$size = filesize($files['tmp_name'][$i]);
		$info = @getimagesize($files['tmp_name'][$i]);
		$total += $size;
		if (!$info || !isset(PHOTO_TYPES[$info['mime']]) || $size > MAX_PHOTO_BYTES || $total > MAX_TOTAL_BYTES || count($photos) >= MAX_PHOTOS) {
			fail(422, 'photos');
		}
		$photos[] = ['type' => $info['mime'], 'data' => file_get_contents($files['tmp_name'][$i])];
	}
}

if (tooMany()) {
	fail(429, 'limit');
}

$body = implode("\r\n", [
	'Ime: ' . $name,
	'Telefon: ' . $phone,
	'E-mail: ' . ($email ?: '-'),
	'Mjesto: ' . $place,
	'Krov: ' . $roof,
	'Površina: ' . ($area !== '' ? $area . ' m²' : '-'),
	'Jezik stranice: ' . strtoupper($lang),
	'Fotografije: ' . count($photos),
	'',
	preg_replace('/\r\n|\r|\n/', "\r\n", $message),
]);

/* Readable text (quoted-printable, not base64) and no multipart without photos: spam filters
   score a base64-only text body and an empty multipart as suspicious. */
$text = quoted_printable_encode($body);
$headers = [
	'From' => 'DACHWERK web <' . RECIPIENT . '>',
	'MIME-Version' => '1.0',
];
if ($photos === []) {
	$headers['Content-Type'] = 'text/plain; charset=utf-8';
	$headers['Content-Transfer-Encoding'] = 'quoted-printable';
	$mail = $text . "\r\n";
} else {
	$boundary = 'dachwerk-' . bin2hex(random_bytes(16));
	$headers['Content-Type'] = "multipart/mixed; boundary=\"$boundary\"";
	$mail = "--$boundary\r\nContent-Type: text/plain; charset=utf-8\r\nContent-Transfer-Encoding: quoted-printable\r\n\r\n" . $text . "\r\n";
	foreach ($photos as $i => $photo) {
		$file = 'krov-' . ($i + 1) . '.' . PHOTO_TYPES[$photo['type']];
		$mail .= "--$boundary\r\nContent-Type: {$photo['type']}; name=\"$file\"\r\nContent-Disposition: attachment; filename=\"$file\"\r\nContent-Transfer-Encoding: base64\r\n\r\n" . chunk_split(base64_encode($photo['data']));
	}
	$mail .= "--$boundary--\r\n";
}

if ($email !== '') {
	$headers['Reply-To'] = $email;
}

/* Short enough to stay one encoded word (75 characters at most). */
$subject = '=?UTF-8?B?' . base64_encode(mb_strcut("Upit s weba: $place", 0, 42, 'UTF-8')) . '?=';

$login = smtpLogin();
$sent = $login !== null && smtpSend($login['user'], $login['password'], $subject, $mail, $headers);
if (!$sent && !mail(RECIPIENT, $subject, $mail, $headers, '-f' . RECIPIENT)) {
	fail(500, 'mail');
}
finish(200, ['ok' => true]);
