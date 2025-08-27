import state from './state';

export default function drawCircle(ctx, e, fillColor) {
	ctx.beginPath();
	let radius = Math.sqrt(Math.pow(state.prevMouseX - e.offsetX, 2) + Math.pow(state.prevMouseY - e.offsetY, 2));
	ctx.arc(state.prevMouseX, state.prevMouseY, radius, 0, 2 * Math.PI);
	fillColor.checked ? ctx.fill() : ctx.stroke();
}
