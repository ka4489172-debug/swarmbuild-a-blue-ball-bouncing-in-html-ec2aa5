const ball = document.getElementById('ball');

const BALL_SIZE = 60;

let x = Math.random() * (window.innerWidth - BALL_SIZE);
let y = Math.random() * (window.innerHeight - BALL_SIZE);
let vx = 4 * (Math.random() < 0.5 ? 1 : -1);
let vy = 4 * (Math.random() < 0.5 ? 1 : -1);

function getMaxX() { return window.innerWidth - BALL_SIZE; }
function getMaxY() { return window.innerHeight - BALL_SIZE; }

function animate() {
  x += vx;
  y += vy;

  if (x <= 0) { x = 0; vx = Math.abs(vx); }
  if (x >= getMaxX()) { x = getMaxX(); vx = -Math.abs(vx); }
  if (y <= 0) { y = 0; vy = Math.abs(vy); }
  if (y >= getMaxY()) { y = getMaxY(); vy = -Math.abs(vy); }

  ball.style.left = x + 'px';
  ball.style.top = y + 'px';

  requestAnimationFrame(animate);
}

window.addEventListener('resize', () => {
  if (x > getMaxX()) x = getMaxX();
  if (y > getMaxY()) y = getMaxY();
});

animate();
