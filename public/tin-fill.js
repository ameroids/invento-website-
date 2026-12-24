/* <tin-fill> : scroll-driven filling tin. No dependencies.
   progress="0..1"  you drive the fill
   track="#id"      or let it follow the scroll through that element
   Fires "stagechange" with detail.stage = 0..3 */
(() => {
  if (typeof window === 'undefined' || customElements.get('tin-fill')) return;
  const SRC = '/images/apple-infinity-tin.jpg';
  const COLORS = ['#e03438', '#fdd835', '#22c55e', '#2b8fe3'];
  const clamp = v => Math.min(1, Math.max(0, v || 0));

  class TinFill extends HTMLElement {
    static get observedAttributes() { return ['progress']; }
    connectedCallback() {
      if (!this.shadowRoot) {
        this.attachShadow({ mode: 'open' }).innerHTML =
          '<style>:host{display:block;width:100%;max-width:320px;margin:auto}' +
          'canvas{display:block;width:100%;height:auto;filter:drop-shadow(0 18px 18px rgba(15,25,50,.22))}</style>' +
          '<canvas role="img" aria-label="Apple Infinity tin filling up"></canvas>';
        this.canvas = this.shadowRoot.querySelector('canvas');
        this.target = clamp(+this.getAttribute('progress'));
        this.shown = this.target;
        this.stage = -1;
        this.img = new Image();
        this.img.onload = () => { this.prepare(); this.start(); };
        this.img.src = this.getAttribute('src') || '/tin.webp';
      }
      this.io = new IntersectionObserver(([e]) => { this.visible = e.isIntersecting; this.start(); });
      this.io.observe(this);
      this.onScroll = () => {
        const sel = this.getAttribute('track');
        const t = sel && document.querySelector(sel);
        if (!t) return;
        const r = t.getBoundingClientRect(), vh = innerHeight;
        this.progress = (vh * 0.45 - r.top) / Math.max(1, r.height - vh * 0.15);
      };
      addEventListener('scroll', this.onScroll, { passive: true, capture: true });
      this.onScroll();
    }
    disconnectedCallback() {
      removeEventListener('scroll', this.onScroll, { capture: true });
      this.io.disconnect();
      cancelAnimationFrame(this.raf); this.raf = 0;
    }
    attributeChangedCallback(_, __, v) { this.target = clamp(+v); this.start(); }
    set progress(v) { this.setAttribute('progress', clamp(v)); }
    get progress() { return this.target; }

    layer() {
      const c = document.createElement('canvas');
      c.width = this.img.width; c.height = this.img.height;
      return [c, c.getContext('2d')];
    }
    tone(fn) {
      const [c, x] = this.layer();
      x.drawImage(this.img, 0, 0);
      const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
      for (let i = 0; i < p.length; i += 4)
        p[i] = p[i + 1] = p[i + 2] = fn(0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]);
      x.putImageData(d, 0, 0);
      return c;
    }
    prepare() {
      this.canvas.width = this.img.width; this.canvas.height = this.img.height;
      this.empty = this.tone(l => 185 + l * 0.27);
      this.tints = COLORS.map(hex => {
        const rgb = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16));
        const [c, x] = this.layer();
        x.drawImage(this.img, 0, 0);
        const d = x.getImageData(0, 0, c.width, c.height), p = d.data;
        for (let i = 0; i < p.length; i += 4) {
          const l = (0.3 * p[i] + 0.59 * p[i + 1] + 0.11 * p[i + 2]) / 255;
          const shade = Math.min(1, 0.72 + l * 0.6);
          const white = clamp((l - 0.55) / 0.4);
          for (let k = 0; k < 3; k++) p[i + k] = rgb[k] * shade * (1 - white) + 255 * white;
        }
        x.putImageData(d, 0, 0);
        return c;
      });
    }
    start() { if (this.tints && !this.raf) this.raf = requestAnimationFrame(t => this.draw(t)); }
    draw(time) {
      this.raf = 0;
      const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
      this.shown += (this.target - this.shown) * (still ? 1 : 0.08);
      if (Math.abs(this.target - this.shown) < 0.001) this.shown = this.target;
      const p = this.shown, x = this.canvas.getContext('2d');
      const w = this.canvas.width, h = this.canvas.height;
      const stage = Math.min(3, Math.floor(this.target * 4));
      if (stage !== this.stage) {
        this.stage = stage;
        this.dispatchEvent(new CustomEvent('stagechange', { detail: { stage }, bubbles: true, composed: true }));
      }
      x.clearRect(0, 0, w, h);
      x.drawImage(this.empty, 0, 0);

      const fill = clamp(p / 0.85);
      const reveal = clamp((p - 0.85) / 0.15);
      if (fill > 0) {
        const amp = still ? 0 : 11 * Math.min(1, (1 - fill) * 5);
        const level = h - fill * (h + 12) + 6 * (1 - fill);
        x.save(); x.beginPath(); x.moveTo(0, h);
        for (let i = 0; i <= w + 8; i += 8)
          x.lineTo(i, level + Math.sin(i / 55 + time / 420) * amp);
        x.lineTo(w, h); x.closePath(); x.clip();
        const b = Math.min(3, Math.floor(p * 4));
        x.drawImage(this.tints[Math.max(0, b - 1)], 0, 0);
        x.globalAlpha = b ? clamp((p * 4 - b) / 0.25) : 1;
        x.drawImage(this.tints[b], 0, 0);
        x.restore();
      }
      if (reveal > 0) { x.globalAlpha = reveal; x.drawImage(this.img, 0, 0); x.globalAlpha = 1; }

      const moving = p !== this.target || (!still && fill > 0 && fill < 1);
      if (moving && this.visible !== false) this.start();
    }
  }
  customElements.define('tin-fill', TinFill);
})();
