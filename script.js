const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const mouse = { x: null, y: null };

window.addEventListener("mousemove", e => {
   mouse.x = e.clientX;
   mouse.y = e.clientY;
});

class Circle {
   constructor() {
      this.radius = Math.random() * 20 + 10;
      this.x = Math.random() * (canvas.width - this.radius * 2) + this.radius;
      this.y = Math.random() * (canvas.height - this.radius * 2) + this.radius;
      this.vx = (Math.random() - 0.5) * 4;
      this.vy = (Math.random() - 0.5) * 4;
   }

   update() {
      this.x += this.vx;
      this.y += this.vy;


      if (this.x < this.radius || this.x > canvas.width - this.radius)
         this.vx *= -1;

      if (this.y < this.radius || this.y > canvas.height - this.radius)
         this.vy *= -1;


      const dx = this.x - mouse.x;
      const dy = this.y - mouse.y;
      const dist = Math.sqrt(dx * dx + dy * dy);

      if (dist < this.radius + 20) {
         this.vx += dx / dist;
         this.vy += dy / dist;
      }
   }

   draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = "#00e5ff";
      ctx.fill();
   }
}

const circles = [];
const count = Math.floor(Math.random() * 20) + 20;

for (let i = 0; i < count; i++) {
   circles.push(new Circle());
}

function animate() {
   ctx.clearRect(0, 0, canvas.width, canvas.height);
   circles.forEach(c => {
      c.update();
      c.draw();
   });
   requestAnimationFrame(animate);
}

animate();


const input = document.getElementById('input')
const sorting = document.getElementById('sorting')

sorting.addEventListener('click', () => sortString(input.value))

function sortString(str) {
   input.value = str.split('').sort().join('')
}


const area = document.getElementById("draw-area");
let drawing = false;

area.addEventListener("mousedown", () => {
   drawing = true;
});

document.addEventListener("mouseup", () => {
   drawing = false;
});

area.addEventListener("mousemove", (e) => {
   if (!drawing) return;

   const rect = area.getBoundingClientRect();
   const dot = document.createElement("div");

   dot.className = "dot";
   dot.style.left = (e.clientX - rect.left) + "px";
   dot.style.top = (e.clientY - rect.top) + "px";

   area.appendChild(dot);
});