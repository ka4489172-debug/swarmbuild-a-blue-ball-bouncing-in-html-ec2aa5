// Unit tests for ball bouncing logic
// Run with: node test_harness/ball.test.js

let passed = 0;
let failed = 0;

function assert(condition, message) {
  if (condition) {
    console.log(`  PASS: ${message}`);
    passed++;
  } else {
    console.error(`  FAIL: ${message}`);
    failed++;
  }
}

// Simulate the bouncing physics
function simulateStep(state, width, height, ballSize) {
  let { x, y, vx, vy } = state;
  const maxX = width - ballSize;
  const maxY = height - ballSize;

  x += vx;
  y += vy;

  if (x <= 0) { x = 0; vx = Math.abs(vx); }
  if (x >= maxX) { x = maxX; vx = -Math.abs(vx); }
  if (y <= 0) { y = 0; vy = Math.abs(vy); }
  if (y >= maxY) { y = maxY; vy = -Math.abs(vy); }

  return { x, y, vx, vy };
}

const W = 800, H = 600, SIZE = 60;
const maxX = W - SIZE;
const maxY = H - SIZE;

console.log('=== Ball Bouncing Unit Tests ===\n');

// Test 1: Ball reverses horizontal velocity at left wall
console.log('Test: Reverses horizontal velocity at left wall');
{
  const state = simulateStep({ x: 2, y: 200, vx: -5, vy: 3 }, W, H, SIZE);
  assert(state.vx > 0, 'vx becomes positive after hitting left wall');
  assert(state.x >= 0, 'x stays >= 0 after hitting left wall');
}

// Test 2: Ball reverses horizontal velocity at right wall
console.log('Test: Reverses horizontal velocity at right wall');
{
  const state = simulateStep({ x: maxX - 2, y: 200, vx: 5, vy: 3 }, W, H, SIZE);
  assert(state.vx < 0, 'vx becomes negative after hitting right wall');
  assert(state.x <= maxX, 'x stays <= maxX after hitting right wall');
}

// Test 3: Ball reverses vertical velocity at top wall
console.log('Test: Reverses vertical velocity at top wall');
{
  const state = simulateStep({ x: 200, y: 2, vx: 3, vy: -5 }, W, H, SIZE);
  assert(state.vy > 0, 'vy becomes positive after hitting top wall');
  assert(state.y >= 0, 'y stays >= 0 after hitting top wall');
}

// Test 4: Ball reverses vertical velocity at bottom wall
console.log('Test: Reverses vertical velocity at bottom wall');
{
  const state = simulateStep({ x: 200, y: maxY - 2, vx: 3, vy: 5 }, W, H, SIZE);
  assert(state.vy < 0, 'vy becomes negative after hitting bottom wall');
  assert(state.y <= maxY, 'y stays <= maxY after hitting bottom wall');
}

// Test 5: Ball stays within bounds after many steps
console.log('Test: Ball stays within bounds after 1000 steps');
{
  let state = { x: 100, y: 100, vx: 7, vy: 5 };
  let inBounds = true;
  for (let i = 0; i < 1000; i++) {
    state = simulateStep(state, W, H, SIZE);
    if (state.x < 0 || state.x > maxX || state.y < 0 || state.y > maxY) {
      inBounds = false;
      break;
    }
  }
  assert(inBounds, 'Ball stays within bounds after 1000 simulation steps');
}

// Test 6: Ball does not move when velocity is zero
console.log('Test: Ball does not move when velocity is zero');
{
  const state = simulateStep({ x: 100, y: 100, vx: 0, vy: 0 }, W, H, SIZE);
  assert(state.x === 100 && state.y === 100, 'Ball stays at same position with zero velocity');
}

console.log(`\n=== Results: ${passed} passed, ${failed} failed ===`);
if (failed > 0) process.exit(1);
