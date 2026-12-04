export const keys = {};
export const mouse = { dx: 0, dy: 0, left: false, right: false, wheel: 0, free: false };
const pressed = new Set();
let canvasEl = null;

export function initInput(canvas) {
  canvasEl = canvas;
  addEventListener('keydown', (e) => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA')) return; // escribiendo (chat, nombre)
    if (!keys[e.code]) pressed.add(e.code);
    keys[e.code] = true;
    if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Tab'].includes(e.code)) e.preventDefault();
  });
  addEventListener('keyup', (e) => { keys[e.code] = false; });
  addEventListener('mousemove', (e) => {
    if (document.pointerLockElement === canvas || (mouse.free && e.target === canvas)) { mouse.dx += e.movementX || 0; mouse.dy += e.movementY || 0; }
  });
  canvas.addEventListener('mousedown', (e) => {
    if (e.button === 0) { mouse.left = true; pressed.add('Mouse0'); }
    if (e.button === 2) { mouse.right = true; pressed.add('Mouse2'); }
  });
  addEventListener('mouseup', (e) => {
    if (e.button === 0) mouse.left = false;
    if (e.button === 2) mouse.right = false;
  });
  addEventListener('wheel', (e) => { mouse.wheel += Math.sign(e.deltaY); }, { passive: true });
  canvas.addEventListener('contextmenu', (e) => e.preventDefault());
  addEventListener('blur', () => { for (const k in keys) keys[k] = false; mouse.left = mouse.right = false; });
}
export const axes = { x: 0, y: 0 };
export function virtualKey(code, down) { if (down && !keys[code]) pressed.add(code); keys[code] = down; }
export const wasPressed = (code) => pressed.has(code);
export const consume = (code) => pressed.delete(code);
export function endFrame() { pressed.clear(); mouse.dx = 0; mouse.dy = 0; mouse.wheel = 0; }
export function clearInput() { for (const k in keys) keys[k] = false; mouse.left = mouse.right = false; pressed.clear(); axes.x = axes.y = 0; }
