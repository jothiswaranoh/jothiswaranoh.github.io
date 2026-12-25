import { CanvasTexture, SRGBColorSpace } from 'three';
import { screen } from '../content';

const W = 1600, H = 920;
const C = { bg: '#101218', bar: '#181b23', side: '#14161d', text: '#d9dbe3', dim: '#6b7080', key: '#9d9cff', str: '#a9c7a4', fn: '#e3c48d' };
const TOKEN = /("[^"]*")|\b(from|import|async|def|await|return)\b|(@[\w.]+|\b[A-Za-z_]+(?=\())/g;

/** A canvas that draws a code editor and a terminal. `draw(n)` shows the first n typed characters. */
export function createScreen() {
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  const g = canvas.getContext('2d')!;
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  const total = screen.code.length + screen.terminal.reduce((n, l) => n + (l.startsWith('$') ? l.length : 14), 0);
  const font = (px: number) => { g.font = `500 ${px}px "JetBrains Mono", Menlo, monospace`; };

  const codeLine = (line: string, x: number, y: number) => {
    const put = (s: string, color: string) => { g.fillStyle = color; g.fillText(s, x, y); x += g.measureText(s).width; };
    let at = 0;
    for (const m of line.matchAll(TOKEN)) {
      put(line.slice(at, m.index), C.text);
      put(m[0], m[1] ? C.str : m[2] ? C.key : C.fn);
      at = m.index + m[0].length;
    }
    put(line.slice(at), C.text);
    return x;
  };

  const draw = (n: number, cursorOn = true) => {
    g.fillStyle = C.bg; g.fillRect(0, 0, W, H);
    g.fillStyle = C.bar; g.fillRect(0, 0, W, 58);
    ['#5b606e', '#5b606e', '#5b606e'].forEach((c, i) => { g.fillStyle = c; g.beginPath(); g.arc(34 + i * 30, 29, 8, 0, 7); g.fill(); });
    g.fillStyle = C.bg; g.fillRect(150, 10, 290, 48);
    g.textBaseline = 'middle'; font(23); g.fillStyle = C.text; g.fillText(screen.file, 176, 35);
    g.fillStyle = C.key; g.fillRect(150, 8, 290, 3);

    font(31);
    const typed = screen.code.slice(0, n).split('\n');
    let cx = 116, cy = 104;
    screen.code.split('\n').forEach((_, i) => { g.fillStyle = C.dim; g.textAlign = 'right'; g.fillText(String(i + 1), 78, 104 + i * 49); });
    g.textAlign = 'left';
    typed.forEach((l, i) => { cy = 104 + i * 49; cx = codeLine(l, 116, cy); });

    g.fillStyle = C.side; g.fillRect(0, 604, W, H - 604);
    g.fillStyle = '#262a35'; g.fillRect(0, 604, W, 2);
    font(21); g.fillStyle = C.dim; g.fillText('Terminal', 40, 636);
    font(28);
    let left = n - screen.code.length, y = 688;
    for (const l of screen.terminal) {
      if (left <= 0) break;
      const isCmd = l.startsWith('$'), s = isCmd ? l.slice(0, left) : l;
      if (!isCmd && left < 10) break;
      g.fillStyle = isCmd ? C.text : C.str; g.fillText(s, 40, y);
      cx = 40 + g.measureText(s).width; cy = y;
      left -= isCmd ? l.length : 14; y += 54;
    }
    if (cursorOn) { g.fillStyle = C.key; g.fillRect(cx + 5, cy - 19, 15, 36); }
    texture.needsUpdate = true;
  };
  return { texture, draw, total };
}
