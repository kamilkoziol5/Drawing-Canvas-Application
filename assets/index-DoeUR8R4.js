(function(){const o=document.createElement("link").relList;if(o&&o.supports&&o.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))r(t);new MutationObserver(t=>{for(const i of t)if(i.type==="childList")for(const a of i.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&r(a)}).observe(document,{childList:!0,subtree:!0});function l(t){const i={};return t.integrity&&(i.integrity=t.integrity),t.referrerPolicy&&(i.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?i.credentials="include":t.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(t){if(t.ep)return;t.ep=!0;const i=l(t);fetch(t.href,i)}})();function d(){const e=document.querySelector("#app"),o=document.createElement("div");o.classList.add("container"),o.innerHTML=`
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
    
    `,e.append(o)}const s={prevMouseX:"",prevMouseY:"",snapshow:"",isDrawing:!1,brushWidth:5,selectedTool:"brush",selectedColor:"rgb(41, 41, 41)"};function u(e){s.brushWidth=e.value}function f(e,o,l){return l.checked?e.fillRect(o.offsetX,o.offsetY,s.prevMouseX-o.offsetX,s.prevMouseY-o.offsetY):e.strokeRect(o.offsetX,o.offsetY,s.prevMouseX-o.offsetX,s.prevMouseY-o.offsetY)}function p(e,o,l){e.beginPath();let r=Math.sqrt(Math.pow(s.prevMouseX-o.offsetX,2)+Math.pow(s.prevMouseY-o.offsetY,2));e.arc(s.prevMouseX,s.prevMouseY,r,0,2*Math.PI),l.checked?e.fill():e.stroke()}function v(e,o,l){e.beginPath(),e.moveTo(s.prevMouseX,s.prevMouseY),e.lineTo(o.offsetX,o.offsetY),e.lineTo(s.prevMouseX*2-o.offsetX,o.offsetY),e.closePath(),l.checked?e.fill():e.stroke()}function h(e,o){const l=document.querySelector("#fill-color");s.isDrawing&&(e.putImageData(s.snapshow,0,0),s.selectedTool==="brush"||s.selectedTool==="eraser"?(e.strokeStyle=s.selectedTool==="eraser"?"#ececec":s.selectedColor,e.lineTo(o.offsetX,o.offsetY),e.lineJoin="round",e.lineCap="round",e.stroke()):s.selectedTool==="rectangle"?f(e,o,l):s.selectedTool==="circle"?p(e,o,l):s.selectedTool==="triangle"&&v(e,o,l))}function m(e){document.querySelector(".options .selected").classList.remove("selected"),e.classList.add("selected"),s.selectedColor=window.getComputedStyle(e).getPropertyValue("background-color")}function g(e,o,l){s.isDrawing=!0,s.prevMouseX=l.offsetX,s.prevMouseY=l.offsetY,o.beginPath(),o.lineWidth=s.brushWidth,o.strokeStyle=s.selectedColor,o.fillStyle=s.selectedColor,s.snapshow=o.getImageData(0,0,e.width,e.height)}function y(e,o){e.clearRect(0,0,o.width,o.height)}function b(e){const o=document.createElement("a");o.download=`${Date.now()}.jpg`,o.href=e.toDataURL(),o.click()}function w(e){e.fillStyle="#fff",e.fillRect(0,0,canvas.width,canvas.height),e.fillStyle=s.selectedColor}function L(){const e=document.querySelector("#canvas"),o=e.getContext("2d"),l=document.querySelectorAll(".tool"),r=document.querySelector("#size-slider"),t=document.querySelectorAll(".colors .option"),i=document.querySelector("#color-picker"),a=document.querySelector(".clear-canvas"),c=document.querySelector(".save-img");window.addEventListener("load",()=>{e.width=e.offsetWidth,e.height=e.offsetHeight,w(o)}),e.addEventListener("mousedown",n=>{g(e,o,n)}),e.addEventListener("mousemove",n=>{h(o,n)}),e.addEventListener("mouseup",n=>{s.isDrawing=!1}),l.forEach(n=>{n.addEventListener("click",()=>{document.querySelector(".options .active").classList.remove("active"),n.classList.add("active"),s.selectedTool=n.id,console.log(s.selectedTool)})}),r.addEventListener("change",()=>{u(r)}),t.forEach(n=>{n.addEventListener("click",()=>{m(n)})}),i.addEventListener("change",()=>{i.parentElement.style.background=i.value,i.parentElement.click()}),a.addEventListener("click",()=>{y(o,e)}),c.addEventListener("click",()=>{b(e)})}d();L();
