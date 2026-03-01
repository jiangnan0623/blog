/**
 * terminal.js - Typewriter animation for terminal hero
 */
class TypeWriter {
  constructor(options = {}) {
    this.container = options.container;
    this.lines = options.lines || [];
    this.speed = options.speed || 45;       // ms per character
    this.lineDelay = options.lineDelay || 600;  // ms between lines
    this.onComplete = options.onComplete || null;
    this.currentLine = 0;
    this.currentChar = 0;
    this.timers = [];
  }

  start() {
    if (!this.container) return;
    this.processNextLine();
  }

  processNextLine() {
    if (this.currentLine >= this.lines.length) {
      if (this.onComplete) this.onComplete();
      return;
    }

    const lineConfig = this.lines[this.currentLine];
    const lineEl = this.createLineElement(lineConfig);
    this.container.appendChild(lineEl);

    // Scroll into view
    lineEl.scrollIntoView({ block: 'nearest', behavior: 'smooth' });

    if (lineConfig.instant || lineConfig.type === 'output') {
      // Show instantly
      const textEl = lineEl.querySelector('.typed-text') || lineEl;
      textEl.textContent = lineConfig.text;

      const t = setTimeout(() => {
        this.currentLine++;
        this.processNextLine();
      }, lineConfig.delay || this.lineDelay);
      this.timers.push(t);
    } else {
      // Typewriter effect
      this.typeText(lineEl, lineConfig);
    }
  }

  typeText(lineEl, lineConfig) {
    const textEl = lineEl.querySelector('.typed-text');
    if (!textEl) return;

    const text = lineConfig.text;
    let i = 0;

    const type = () => {
      if (i < text.length) {
        textEl.textContent += text[i];
        i++;
        const t = setTimeout(type, this.speed + (Math.random() * 30 - 15));
        this.timers.push(t);
      } else {
        // Remove cursor from previous line
        const cursor = lineEl.querySelector('.cursor-blink');
        if (cursor && !lineConfig.keepCursor) {
          cursor.style.display = 'none';
        }

        const t = setTimeout(() => {
          this.currentLine++;
          this.processNextLine();
        }, lineConfig.delay || this.lineDelay);
        this.timers.push(t);
      }
    };

    const t = setTimeout(type, lineConfig.startDelay || 0);
    this.timers.push(t);
  }

  createLineElement(config) {
    const lineEl = document.createElement('div');
    lineEl.className = 'terminal-line';

    if (config.type === 'command') {
      lineEl.innerHTML = `
        <span class="terminal-prompt">${config.prompt || '❯'}</span>
        <span class="typed-text"></span><span class="cursor-blink"></span>
      `;
    } else if (config.type === 'output') {
      lineEl.innerHTML = `
        <span class="terminal-output ${config.highlight ? 'highlight' : ''}">
          <span class="typed-text">${config.text}</span>
        </span>
      `;
      // Reset for instant output
      lineEl.querySelector('.typed-text').textContent = '';
    } else if (config.type === 'blank') {
      lineEl.innerHTML = '&nbsp;';
    } else {
      lineEl.innerHTML = `
        <span class="terminal-output">
          <span class="typed-text"></span>
        </span>
      `;
    }

    return lineEl;
  }

  destroy() {
    this.timers.forEach(t => clearTimeout(t));
    this.timers = [];
  }
}

// ===================== Terminal Hero Init =====================
function initTerminalHero() {
  const termBody = document.getElementById('terminal-body');
  if (!termBody) return;

  const lines = [
    { type: 'command', prompt: '❯', text: 'whoami', delay: 300 },
    { type: 'output', text: 'dev — Full-Stack Engineer & Open Source Enthusiast', highlight: true, delay: 200 },
    { type: 'blank', delay: 100 },
    { type: 'command', prompt: '❯', text: 'cat skills.txt', delay: 400 },
    { type: 'output', text: '▸ Rust · Go · TypeScript · Python · Linux', delay: 100 },
    { type: 'output', text: '▸ Docker · Kubernetes · CI/CD · System Design', delay: 100 },
    { type: 'output', text: '▸ React · Node.js · PostgreSQL · Redis', delay: 200 },
    { type: 'blank', delay: 100 },
    { type: 'command', prompt: '❯', text: 'echo $MOTTO', delay: 400 },
    { type: 'output', text: '"代码是诗，架构是艺术，Bug 是成长的阶梯。"', highlight: true, delay: 200 },
    { type: 'blank', delay: 100 },
    { type: 'command', prompt: '❯', text: './run blog --mode=explore', delay: 300, keepCursor: true }
  ];

  const tw = new TypeWriter({
    container: termBody,
    lines,
    speed: 40,
    lineDelay: 500
  });

  // Start after a brief pause
  setTimeout(() => tw.start(), 600);
}
