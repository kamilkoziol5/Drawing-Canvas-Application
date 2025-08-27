import state from './state';

export default function setCanvasBackground(ctx) {
	ctx.fillStyle = '#fff';
	ctx.fillRect(0, 0, canvas.width, canvas.height);
	ctx.fillStyle = state.selectedColor;
}
