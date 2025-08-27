import state from './state';

export default function drawLine(canvas, ctx, e) {
	state.isDrawing = true;
	state.prevMouseX = e.offsetX;
	state.prevMouseY = e.offsetY;
	ctx.beginPath();
	ctx.lineWidth = state.brushWidth;
	ctx.strokeStyle = state.selectedColor;
	ctx.fillStyle = state.selectedColor;
	state.snapshow = ctx.getImageData(0, 0, canvas.width, canvas.height);
}
