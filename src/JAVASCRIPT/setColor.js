import state from './state';

export default function setColor(btn) {
	document.querySelector('.options .selected').classList.remove('selected');
	btn.classList.add('selected');
	state.selectedColor = window.getComputedStyle(btn).getPropertyValue('background-color');
}
