/**
 * matrix.js - Matrix rain background effect
 */
class MatrixRain {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.columns = [];
    this.animId = null;
    this.paused = false;

    // Characters pool: katakana + digits + symbols
    this.chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン0123456789ABCDEF<>{}[]|/\\;:';
    this.fontSize = 13;

    this.resize();
    this.init();

    window.addEventListener('resize', () => this.resize(), { passive: true });

    // Pause when tab hidden
    document.addEventListener('visibilitychange', () => {
      this.paused = document.hidden;
      if (!this.paused) this.animate();
    });
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.init();
  }

  init() {
    const cols = Math.floor(this.canvas.width / this.fontSize);
    this.columns = Array.from({ length: cols }, () => ({
      y: Math.random() * -this.canvas.height,
      speed: 0.5 + Math.random() * 1.5,
      opacity: 0.3 + Math.random() * 0.7,
      chars: Array.from({ length: 24 }, () => this.randomChar())
    }));
  }

  randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }

  draw() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    // Fade trail
    ctx.fillStyle = 'rgba(13, 13, 13, 0.05)';
    ctx.fillRect(0, 0, w, h);

    ctx.font = `${this.fontSize}px 'JetBrains Mono', monospace`;

    this.columns.forEach((col, i) => {
      const x = i * this.fontSize;

      col.chars.forEach((char, j) => {
        const yPos = col.y + j * this.fontSize;
        if (yPos < -this.fontSize || yPos > h + this.fontSize) return;

        // Head char: bright white
        if (j === col.chars.length - 1) {
          ctx.fillStyle = `rgba(220, 255, 220, ${col.opacity})`;
        } else if (j > col.chars.length - 4) {
          ctx.fillStyle = `rgba(0, 255, 65, ${col.opacity * 0.8})`;
        } else {
          const fade = (j / col.chars.length) * col.opacity * 0.5;
          ctx.fillStyle = `rgba(0, 200, 50, ${fade})`;
        }

        ctx.fillText(char, x, yPos);

        // Randomly mutate characters
        if (Math.random() < 0.02) {
          col.chars[j] = this.randomChar();
        }
      });

      // Move column down
      col.y += col.speed;

      // Reset when off screen
      if (col.y > h + col.chars.length * this.fontSize) {
        col.y = -col.chars.length * this.fontSize;
        col.speed = 0.5 + Math.random() * 1.5;
        col.opacity = 0.3 + Math.random() * 0.7;
      }
    });
  }

  animate() {
    if (this.paused) return;
    this.draw();
    this.animId = requestAnimationFrame(() => this.animate());
  }

  start() {
    if (this.animId) cancelAnimationFrame(this.animId);
    this.animate();
  }

  stop() {
    if (this.animId) {
      cancelAnimationFrame(this.animId);
      this.animId = null;
    }
  }
}
