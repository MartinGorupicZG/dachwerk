/* 3D house for the roof configurator. Loaded only when the configurator comes near the screen.
   Renders on demand: nothing is drawn while nothing changes. */
import {
	BoxGeometry,
	CanvasTexture,
	Color,
	DirectionalLight,
	Group,
	HemisphereLight,
	MathUtils,
	Mesh,
	MeshStandardMaterial,
	EdgesGeometry,
	NeutralToneMapping,
	PerspectiveCamera,
	PlaneGeometry,
	Raycaster,
	Scene,
	SRGBColorSpace,
	Vector2,
	Vector3,
	WebGLRenderer,
	PCFShadowMap,
	PMREMGenerator,
	TOUCH,
} from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { LineSegments2 } from 'three/addons/lines/LineSegments2.js';
import { LineSegmentsGeometry } from 'three/addons/lines/LineSegmentsGeometry.js';
import { LineMaterial } from 'three/addons/lines/LineMaterial.js';
import { gsap } from 'gsap';

/* Blender (z up, -y towards the viewer) to three.js (y up, +z towards the viewer). */
export const toThree = ([x, y, z]) => new Vector3(x, z, -y);

const HORIZONTAL_FOV = 54;
const DIMMED = 0.72; // how far parts of other services fade into the background
const SERVICE_TINT = 0.6; // every part of the chosen service turns this far towards yellow
const FOCUS_TINT = 0.88; // chosen parts and the part on the card
const PREVIEW_TINT = 0.35; // a service under the pointer in the list
const DISTANCE = { min: 2, max: 30 }; // metres the camera may come to the point it looks at
const LINE_WIDTH = 2; // outline of chosen parts, in CSS pixels
const HOVER = 0.45; // opacity of the outline of the part under the pointer
const EDGE_ANGLE = 30; // faces meeting at a smaller angle share no outline (round gutters, pipes)

/* The official logo file drawn large onto a black board face, with clear space around it. */
const signTexture = async ({ logoUrl, logoAspect }, background, aspect, maxAnisotropy) => {
	const image = new Image();
	image.src = logoUrl;
	await image.decode();
	const canvas = document.createElement('canvas');
	canvas.width = 2048;
	canvas.height = Math.round(2048 / aspect);
	const context = canvas.getContext('2d');
	context.fillStyle = background;
	context.fillRect(0, 0, canvas.width, canvas.height);
	const logoWidth = canvas.width * 0.8;
	const logoHeight = logoWidth / logoAspect;
	context.drawImage(image, (canvas.width - logoWidth) / 2, (canvas.height - logoHeight) / 2, logoWidth, logoHeight);
	const texture = new CanvasTexture(canvas);
	texture.colorSpace = SRGBColorSpace;
	texture.anisotropy = maxAnisotropy;
	return texture;
};

const createSign = async (sign, { background, ground, renderer }) => {
	const { width, height, clearance } = sign;
	const group = new Group();
	const post = new MeshStandardMaterial({ color: ground, roughness: 0.7 });
	const board = new MeshStandardMaterial({ color: background, roughness: 0.6 });
	const face = new MeshStandardMaterial({
		map: await signTexture(sign, background, width / height, renderer.capabilities.getMaxAnisotropy()),
		roughness: 0.6,
	});
	const depth = 0.06;
	/* Faces of a box: +x, -x, +y, -y, front (+z), back (-z). */
	const panel = new Mesh(new BoxGeometry(width, height, depth), [board, board, board, board, face, board]);
	panel.position.y = clearance + height / 2;
	group.add(panel);
	for (const x of [-width * 0.38, width * 0.38]) {
		const leg = new Mesh(new BoxGeometry(0.09, clearance + height, 0.09), post);
		leg.position.set(x, (clearance + height) / 2, -depth / 2 - 0.045);
		group.add(leg);
	}
	group.traverse((object) => {
		object.castShadow = true;
		object.receiveShadow = true;
	});
	const [x, y] = sign.position;
	const [toX, toY] = sign.facing;
	group.position.copy(toThree([x, y, 0]));
	/* Front of the board (+z) turned towards the facing point. */
	group.rotation.y = Math.atan2(toX - x, -(toY - y));
	return group;
};

export async function createHouseScene({ container, url, sign, roof, accent, background, ground, reducedMotion, services = {}, onPick, onFrame }) {
	const renderer = new WebGLRenderer({ antialias: true });
	renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
	renderer.outputColorSpace = SRGBColorSpace;
	renderer.toneMapping = NeutralToneMapping;
	renderer.shadowMap.enabled = true;
	renderer.shadowMap.type = PCFShadowMap;
	container.append(renderer.domElement);

	const scene = new Scene();
	scene.background = new Color(background);
	const camera = new PerspectiveCamera(40, 1, 0.1, 200);

	/* Soft surroundings for reflections, so sheet metal does not turn black. */
	const pmrem = new PMREMGenerator(renderer);
	scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
	scene.environmentIntensity = 0.45;
	pmrem.dispose();

	scene.add(new HemisphereLight(0xffffff, 0x8a8a8a, 1.3));
	const sun = new DirectionalLight(0xffffff, 2.4);
	sun.position.copy(toThree([-6, -14, 20]));
	sun.target.position.copy(toThree([7, 0, 3]));
	sun.castShadow = true;
	sun.shadow.mapSize.set(2048, 2048);
	sun.shadow.bias = -0.0004;
	sun.shadow.normalBias = 0.02;
	Object.assign(sun.shadow.camera, { left: -14, right: 14, top: 14, bottom: -14, near: 1, far: 60 });
	scene.add(sun, sun.target);

	/* Plate under the house, like an architectural model. */
	const plate = new Mesh(new PlaneGeometry(26, 17), new MeshStandardMaterial({ color: ground, roughness: 1 }));
	plate.rotation.x = -Math.PI / 2;
	plate.position.copy(toThree([7.2, -0.4, 0]));
	plate.receiveShadow = true;
	scene.add(plate);

	const [gltf, signGroup] = await Promise.all([
		new GLTFLoader().loadAsync(url),
		createSign(sign, { background, ground, renderer }),
	]);
	scene.add(gltf.scene, signGroup);

	/* Every mesh keeps its own material so it can change colour on its own. */
	const parts = [];
	const accentColor = new Color(accent);
	const backgroundColor = new Color(background);
	gltf.scene.traverse((object) => {
		if (!object.isMesh) return;
		object.castShadow = true;
		object.receiveShadow = true;
		object.material = object.material.clone();
		/* A layer that is not offered (such as the flat roof's slab) is plain house. */
		const { layer = null } = object.userData;
		const part = services[object.userData.part]?.includes(layer) ? object.userData.part : 'context';
		/* The model is shown in calm greys, lighter or darker as in Blender, so yellow
		   alone tells what is chosen. */
		const srgb = {};
		object.material.color.getRGB(srgb, SRGBColorSpace);
		const value = 0.3 + 0.6 * (0.2126 * srgb.r + 0.7152 * srgb.g + 0.0722 * srgb.b);
		const base = new Color().setRGB(value, value * 0.985, value * 0.96, SRGBColorSpace);
		object.material.color.copy(base);
		parts.push({ mesh: object, part, layer, base, target: base.clone() });
	});
	/* Pitch -------------------------------------------------------------- */

	/* The model is built at one pitch. For another one every point of the roof moves up or down:
	   the walls and the plan stay, and layers keep their thickness at right angles to the slope. */
	const built = MathUtils.degToRad(roof.pitch);
	let pitch = built;
	const slopeAt = (angle, z) => roof.eave + Math.tan(angle) * (roof.wall - Math.abs(z));
	const onRoof = (y, z) => slopeAt(pitch, z) + ((y - slopeAt(built, z)) * Math.cos(built)) / Math.cos(pitch);
	const lift = (z) => slopeAt(pitch, z) - slopeAt(built, z);
	const EAVE = 4.7; // the gutter hangs here, metres from the ridge in plan
	const reshape = {
		metalwork__gutter: (y) => y + lift(EAVE),
		metalwork__gutterhooks: (y) => y + lift(EAVE),
		metalwork__downpipe: (y) => y + lift(EAVE) * MathUtils.clamp((y - 4.5) / 0.8, 0, 1), // only the bend at the top
		context__chimney: (y) => (y > 6 ? y + lift(1.5) : y),
		context__walls: (y, z) => (y > 5.9 ? y + lift(z) : y), // gable
	};
	const reshapeOf = ({ name }) => reshape[name] ?? (/^(pitched__|metalwork__(eaves|verge|chimney|snowguard))/.test(name) ? onRoof : null);
	/* Labels and camera targets on the roof move with it. */
	const bend = (point) => {
		if (point.y > 5.5 && point.x < 11 && Math.abs(point.z) < 5) point.y = onRoof(point.y, point.z);
		return point;
	};
	const bendArray = (array, original, move) => {
		for (let i = 0; i < array.length; i += 3) array[i + 1] = move(original[i + 1], original[i + 2]);
	};
	const bendEdges = (entry) => {
		const move = reshapeOf(entry.mesh);
		if (!move || !entry.edges) return;
		const { data } = entry.edges.geometry.attributes.instanceStart;
		entry.edgesBuilt ??= data.array.slice();
		bendArray(data.array, entry.edgesBuilt, move);
		data.needsUpdate = true;
	};
	const bendMeshes = () => {
		for (const entry of parts) {
			const move = reshapeOf(entry.mesh);
			if (!move) continue;
			const { geometry } = entry.mesh;
			const { position } = geometry.attributes;
			entry.built ??= position.array.slice();
			bendArray(position.array, entry.built, move);
			position.needsUpdate = true;
			geometry.computeVertexNormals();
			geometry.computeBoundingBox();
			geometry.computeBoundingSphere();
			bendEdges(entry);
		}
	};

	/* Outlines ----------------------------------------------------------- */

	/* Chosen parts keep their own colour and get yellow edges on every element: each tile,
	   batten and board stays recognisable, also where two chosen layers touch. */
	const lineMaterial = (opacity) =>
		new LineMaterial({ color: accentColor, linewidth: LINE_WIDTH, transparent: opacity < 1, opacity, toneMapped: false });
	const chosenLines = lineMaterial(1);
	const hoverLines = lineMaterial(HOVER);
	for (const entry of parts) {
		/* Faces give way a little, so edges lying on them are drawn on top. */
		Object.assign(entry.mesh.material, { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
	}
	/* Edges are built the first time a part needs them, always from the model as it was made. */
	const builtGeometry = ({ mesh, built: original }) => {
		if (!original) return mesh.geometry;
		const geometry = mesh.geometry.clone();
		geometry.attributes.position.array.set(original);
		return geometry;
	};
	const edgesOf = (entry) => {
		if (!entry.edges) {
			const geometry = new LineSegmentsGeometry().fromEdgesGeometry(new EdgesGeometry(builtGeometry(entry), EDGE_ANGLE));
			entry.edges = new LineSegments2(geometry, chosenLines);
			entry.edges.frustumCulled = false; // its bounds do not follow the pitch
			entry.mesh.add(entry.edges);
			bendEdges(entry);
		}
		return entry.edges;
	};

	const pickable = parts.filter(({ part }) => part !== 'context').map(({ mesh }) => mesh);
	const partOf = (mesh) => parts.find((entry) => entry.mesh === mesh);

	/* Camera ------------------------------------------------------------- */

	const controls = new OrbitControls(camera, renderer.domElement);
	Object.assign(controls, {
		enableZoom: false,
		minDistance: DISTANCE.min,
		maxDistance: DISTANCE.max,
		enablePan: false,
		rotateSpeed: 0.5,
		minPolarAngle: MathUtils.degToRad(25),
		maxPolarAngle: MathUtils.degToRad(82),
		minAzimuthAngle: MathUtils.degToRad(-115),
		maxAzimuthAngle: MathUtils.degToRad(70),
	});
	/* One finger: sideways turns the house, up and down still scrolls the page. */
	controls.touches = { ONE: TOUCH.ROTATE, TWO: TOUCH.DOLLY_ROTATE };
	renderer.domElement.style.touchAction = 'pan-y';

	/* The wheel zooms only after a click on the house, so it still scrolls the page past it.
	   data-lenis-prevent keeps the smooth page scroll away from the canvas meanwhile. */
	const armZoom = (on) => {
		controls.enableZoom = on;
		renderer.domElement.toggleAttribute('data-lenis-prevent', on);
	};
	renderer.domElement.addEventListener('pointerdown', () => armZoom(true));
	container.addEventListener('pointerleave', () => armZoom(false));

	/* Buttons: factor below 1 comes closer. */
	const zoom = (factor) => {
		const offset = camera.position.clone().sub(controls.target);
		offset.setLength(MathUtils.clamp(offset.length() * factor, DISTANCE.min, DISTANCE.max)).add(controls.target);
		gsap.killTweensOf(camera.position);
		gsap.to(camera.position, {
			x: offset.x,
			y: offset.y,
			z: offset.z,
			duration: reducedMotion.matches ? 0 : 0.45,
			ease: 'power2.out',
			onUpdate: () => {
				controls.update();
				requestRender();
			},
		});
	};

	/* Pixels covered on the left by the panel and on the right by the card. */
	const frame = { covered: 0, right: 0 };
	let current = null;

	const resize = () => {
		const width = container.clientWidth;
		const height = container.clientHeight;
		if (!width || !height) return;
		renderer.setSize(width, height, false);
		for (const material of [chosenLines, hoverLines]) material.resolution.set(width, height);
		/* The free area between panel and card is framed as if it were the whole canvas. */
		const free = Math.max(width - frame.covered - frame.right, width * 0.4);
		camera.aspect = free / height;
		const fov = 2 * Math.atan(Math.tan(MathUtils.degToRad(HORIZONTAL_FOV / 2)) / camera.aspect);
		camera.fov = MathUtils.clamp(MathUtils.radToDeg(fov), 26, 64);
		camera.setViewOffset(free, height, -Math.min(frame.covered, width - free), 0, width, height);
		camera.updateProjectionMatrix();
		requestRender();
	};

	const setView = (view, covered, right = 0) => {
		const position = toThree(view.position);
		const target = toThree(view.target);
		const height = target.y;
		position.y += bend(target).y - height;
		const changed = view !== current;
		const first = current === null;
		current = view;
		/* Called again on every resize: only a new view restarts the camera. */
		gsap.killTweensOf(changed ? [camera.position, controls.target, frame] : frame);
		const duration = reducedMotion.matches || first ? 0 : 0.9;
		const ease = 'power3.inOut';
		const update = () => {
			controls.update();
			resize();
		};
		if (changed) {
			gsap.to(camera.position, { x: position.x, y: position.y, z: position.z, duration, ease, onUpdate: update });
			gsap.to(controls.target, { x: target.x, y: target.y, z: target.z, duration, ease, onUpdate: update });
		}
		gsap.to(frame, { covered, right, duration: changed ? duration : 0, ease, onUpdate: update, onComplete: update });
	};

	/* Angle in degrees. The camera follows the part of the roof it looks at. */
	const setPitch = (degrees) => {
		const angle = MathUtils.degToRad(degrees);
		if (angle === pitch) return;
		const before = current && bend(toThree(current.target)).y;
		pitch = angle;
		bendMeshes();
		if (current) {
			const moved = bend(toThree(current.target)).y - before;
			camera.position.y += moved;
			controls.target.y += moved;
			controls.update();
		}
		requestRender();
	};

	/* Colours ------------------------------------------------------------ */

	/* focus: 'part-layer' shown on the card */
	let state = { selected: null, preview: null, chosen: new Set(), focus: null };
	let hovered = null;

	const updateTargets = () => {
		for (const entry of parts) {
			const { part, layer, base, target } = entry;
			target.copy(base);
			const key = `${part}-${layer}`;
			const focused = state.focus === key;
			const picked = state.chosen.has(key);
			/* Nothing of the service chosen yet: all of it light yellow, to show what belongs to it.
			   Then only what is chosen and the part on the card are yellow. */
			const untouched = state.selected && !state.focus && ![...state.chosen].some((k) => k.startsWith(`${state.selected}-`));
			if (state.selected && part !== state.selected) target.lerp(backgroundColor, DIMMED);
			else if (focused || picked) target.lerp(accentColor, FOCUS_TINT);
			else if (state.selected && untouched) target.lerp(accentColor, SERVICE_TINT);
			else if (!state.selected && state.preview === part) target.lerp(accentColor, PREVIEW_TINT);
			const chosen = picked || focused;
			const hover = entry === hovered;
			if (chosen || hover) {
				const edges = edgesOf(entry);
				edges.material = chosen ? chosenLines : hoverLines;
				edges.visible = true;
			} else if (entry.edges) {
				entry.edges.visible = false;
			}
		}
		requestRender();
	};

	const setState = (next) => {
		state = { ...state, ...next };
		updateTargets();
	};

	/* Pointer ------------------------------------------------------------ */

	const raycaster = new Raycaster();
	const pointer = new Vector2();
	const pick = (event) => {
		const rect = renderer.domElement.getBoundingClientRect();
		pointer.set(((event.clientX - rect.left) / rect.width) * 2 - 1, -((event.clientY - rect.top) / rect.height) * 2 + 1);
		raycaster.setFromCamera(pointer, camera);
		const [hit] = raycaster.intersectObjects([...parts.filter(({ part }) => part === 'context').map(({ mesh }) => mesh), ...pickable], false);
		return hit && partOf(hit.object).part !== 'context' ? partOf(hit.object) : null;
	};

	let down = null;
	renderer.domElement.addEventListener('pointerdown', (event) => {
		down = { x: event.clientX, y: event.clientY, time: event.timeStamp };
	});
	renderer.domElement.addEventListener('pointerup', (event) => {
		if (!down) return;
		const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
		const quick = event.timeStamp - down.time < 600;
		down = null;
		if (moved > 6 || !quick) return;
		const entry = pick(event);
		if (entry) onPick({ part: entry.part, layer: entry.layer });
	});
	renderer.domElement.addEventListener('pointermove', (event) => {
		if (event.pointerType !== 'mouse' || event.buttons) return;
		const entry = pick(event);
		if (entry === hovered) return;
		hovered = entry;
		renderer.domElement.style.cursor = entry ? 'pointer' : 'grab';
		updateTargets();
	});
	renderer.domElement.addEventListener('pointerleave', () => {
		hovered = null;
		updateTargets();
	});

	/* Rendering ---------------------------------------------------------- */

	let scheduled = false;
	let last = 0;
	function requestRender() {
		if (scheduled) return;
		scheduled = true;
		requestAnimationFrame(draw);
	}

	function draw(time) {
		scheduled = false;
		const step = last ? Math.min((time - last) / 1000, 0.1) : 0.016;
		last = time;
		/* Colours ease towards their target; reduced motion jumps. */
		const amount = reducedMotion.matches ? 1 : 1 - Math.exp(-step * 14);
		let moving = false;
		for (const { mesh, target } of parts) {
			const color = mesh.material.color;
			color.lerp(target, amount);
			if (Math.abs(color.r - target.r) + Math.abs(color.g - target.g) + Math.abs(color.b - target.b) > 0.002) moving = true;
			else color.copy(target);
		}
		renderer.render(scene, camera);
		onFrame();
		if (moving) requestRender();
		else last = 0;
	}

	controls.addEventListener('change', requestRender);
	new ResizeObserver(resize).observe(container);

	/* Screen position of a point in Blender metres, in CSS pixels of the container. */
	const project = (point) => {
		const vector = bend(toThree(point)).project(camera);
		return {
			x: ((vector.x + 1) / 2) * container.clientWidth,
			y: ((1 - vector.y) / 2) * container.clientHeight,
			visible: vector.z < 1,
		};
	};

	return { setView, setState, setPitch, project, requestRender, zoom };
}
