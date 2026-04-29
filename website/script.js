// Simple floating animation for shapes

const circle = document.querySelector(".circle");
const triangle = document.querySelector(".triangle");

let angle = 0;

function animate() {
  angle += 0.02;

  circle.style.transform = `translateY(${Math.sin(angle) * 10}px)`;
  triangle.style.transform = `translateY(${Math.cos(angle) * 10}px)`;

  requestAnimationFrame(animate);
}

animate();