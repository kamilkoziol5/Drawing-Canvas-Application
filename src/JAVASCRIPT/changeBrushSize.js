import state from './state';

export default function changeBrushSize(sizeSlider) {
	state.brushWidth = sizeSlider.value;
}
