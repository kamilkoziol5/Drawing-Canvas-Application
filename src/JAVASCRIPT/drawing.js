import state from './state';
import drawRect from './drawRect';
import drawCircle from './drawCircle';
import drawTriangle from './drawTriangle';

export default function drawing(ctx, e) {
	const fillColor = document.querySelector('#fill-color');

	if (!state.isDrawing) return;

	ctx.putImageData(state.snapshow, 0, 0);

	if (state.selectedTool === 'brush' || state.selectedTool === 'eraser') {
		ctx.strokeStyle = state.selectedTool === 'eraser' ? '#ececec' : state.selectedColor;
		ctx.lineTo(e.offsetX, e.offsetY);
		ctx.lineJoin = 'round';
		ctx.lineCap = 'round';
		ctx.stroke();
	} else if (state.selectedTool === 'rectangle') {
		drawRect(ctx, e, fillColor);
	} else if (state.selectedTool === 'circle') {
		drawCircle(ctx, e, fillColor);
	} else if (state.selectedTool === 'triangle') {
		drawTriangle(ctx, e, fillColor);
	}
}
