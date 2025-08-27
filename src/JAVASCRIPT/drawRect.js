import state from './state';

export default function drawRect(ctx, e, fillColor) {
	if (!fillColor.checked) {
		return ctx.strokeRect(e.offsetX, e.offsetY, state.prevMouseX - e.offsetX, state.prevMouseY - e.offsetY);
	} else {
		return ctx.fillRect(e.offsetX, e.offsetY, state.prevMouseX - e.offsetX, state.prevMouseY - e.offsetY);
	}
}
