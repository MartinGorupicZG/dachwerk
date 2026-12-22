/* Reads what people type in Croatian or German: "120", "120,5", "120.5", "1.200". */
export const parseNumber = (text) => {
	let value = text.trim().replace(/\s/g, '');
	if (/^\d{1,3}(\.\d{3})+(,\d+)?$/.test(value)) value = value.replaceAll('.', '');
	value = value.replace(',', '.');
	return /^\d+(\.\d+)?$/.test(value) ? Number(value) : NaN;
};

export const isValidSize = (value) => value > 0 && value <= 100000;

/* Rounded to what is shown on screen, so the displayed sum is always exact. */
export const roundArea = (value) => Math.round(value * 100) / 100;
/* Roof area above a plan area: a slope is longer than its shadow on the ground. */
export const slopedArea = (plan, degrees) => plan / Math.cos((degrees * Math.PI) / 180);
export const estimate = (area, rate) => Math.round(area * rate * 100) / 100;
