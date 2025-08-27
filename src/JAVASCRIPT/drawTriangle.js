import state from './state';

export default function drawTriangle(ctx, e, fillColor) {
	ctx.beginPath();
	ctx.moveTo(state.prevMouseX, state.prevMouseY);
	ctx.lineTo(e.offsetX, e.offsetY);
	ctx.lineTo(state.prevMouseX * 2 - e.offsetX, e.offsetY);
	ctx.closePath();
	fillColor.checked ? ctx.fill() : ctx.stroke();

}
