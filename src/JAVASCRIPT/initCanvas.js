import changeBrushSize from './changeBrushSize';
import drawing from './drawing';
import setColor from './setColor';
import state from './state';
import drawLine from './drawLine';
import clearRect from './clearRect';
import saveImage from './saveImage';
import setCanvasBackground from './setCanvasBackground';

export default function initCanvas() {
	const canvas = document.querySelector('#canvas'),
		ctx = canvas.getContext('2d'),
		toolBtns = document.querySelectorAll('.tool'),
		sizeSlider = document.querySelector('#size-slider'),
		colorBtns = document.querySelectorAll('.colors .option'),
		colorPicker = document.querySelector('#color-picker'),
		clearBtn = document.querySelector('.clear-canvas'),
		saveImageBtn = document.querySelector('.save-img');

	window.addEventListener('load', () => {
		canvas.width = canvas.offsetWidth;
		canvas.height = canvas.offsetHeight;
		setCanvasBackground(ctx);
	});

	canvas.addEventListener('mousedown', e => {
		drawLine(canvas, ctx, e);
	});

	canvas.addEventListener('mousemove', e => {
		drawing(ctx, e);
	});

	canvas.addEventListener('mouseup', e => {
		state.isDrawing = false;
	});

	toolBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			document.querySelector('.options .active').classList.remove('active');
			btn.classList.add('active');
			state.selectedTool = btn.id;
			console.log(state.selectedTool);
		});
	});

	sizeSlider.addEventListener('change', () => {
		changeBrushSize(sizeSlider);
	});

	colorBtns.forEach(btn => {
		btn.addEventListener('click', () => {
			setColor(btn);
		});
	});

	colorPicker.addEventListener('change', () => {
		colorPicker.parentElement.style.background = colorPicker.value;
		colorPicker.parentElement.click();
	});

	clearBtn.addEventListener('click', () => {
		clearRect(ctx, canvas);
	});

	saveImageBtn.addEventListener('click', () => {
		saveImage(canvas);
	});
}
