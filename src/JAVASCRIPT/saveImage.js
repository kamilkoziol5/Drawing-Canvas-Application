export default function saveImage(canvas) {
	const link = document.createElement('a');
	link.download = `${Date.now()}.jpg`;
	link.href = canvas.toDataURL();
	link.click();
}
