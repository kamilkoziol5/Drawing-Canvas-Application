export default function renderCanvas() {
	const app = document.querySelector('#app');
	const div = document.createElement('div');
	div.classList.add('container');
	div.innerHTML = `
    			<section class="tool-board">
				<div class="row">
					<label class="title">Shapes</label>
					<ul class="options">
						<li class="option tool" id="rectangle">
							<span class="material-symbols-outlined icon-tool"> square </span>
							<span class="text">Rectangle</span>
						</li>
						<li class="option tool" id="circle">
							<span class="material-symbols-outlined icon-tool"> circle </span>
							<span class="text">Circle</span>
						</li>
						<li class="option tool" id="triangle">
							<span class="material-symbols-outlined icon-tool"> change_history </span>
							<span class="text">Triangle</span>
						</li>
						<li class="option">
							<input type="checkbox" id="fill-color" />
							<label for="fill-color">Fill Color</label>
						</li>
					</ul>
				</div>

				<div class="row">
					<label class="title">Options</label>
					<ul class="options">
						<li class="option tool active" id="brush">
							<span class="material-symbols-outlined icon-tool"> brush </span>
							<span class="text">Brush</span>
						</li>
						<li class="option tool" id="eraser">
							<span class="material-symbols-outlined icon-tool"> eraser_size_1 </span>
							<span class="text">Eraser</span>
						</li>

						<li class="option">
							<input type="range" id="size-slider" min="1" max="30" value="5" />
						</li>
					</ul>
				</div>

				<div class="row colors">
					<label class="title">Colors</label>
					<ul class="options">
						<li class="option selected"></li>
						<li class="option"></li>
						<li class="option"></li>
						<li class="option"></li>
						<li class="option">
							<input type="color" id="color-picker" value="#504dff" />
						</li>
					</ul>
				</div>

				<div class="row buttons">
					<button class="clear-canvas">Clear Canvas</button>
					<button class="save-img">Save As Image</button>
				</div>
			</section>

			<section class="drawing-board">
				<canvas id="canvas" width="700" height="700"></canvas>
			</section>
    
    `;

	app.append(div);
}
