(() => {
  "use strict";

  function drawHeartPath(ctx, cx, cy, size) {
    const w = size;
    const h = size * 0.92;
    const topY = cy - h * 0.36;

    ctx.beginPath();
    ctx.moveTo(cx, cy + h * 0.46);
    ctx.bezierCurveTo(
      cx - w * 0.56, cy + h * 0.14,
      cx - w * 0.56, topY - h * 0.24,
      cx, topY + h * 0.14
    );
    ctx.bezierCurveTo(
      cx + w * 0.56, topY - h * 0.24,
      cx + w * 0.56, cy + h * 0.14,
      cx, cy + h * 0.46
    );
    ctx.closePath();
  }

  function drawPetal(ctx, x, y, size, rotation, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.6);
    ctx.bezierCurveTo(size * 0.55, -size * 0.3, size * 0.5, size * 0.45, 0, size * 0.6);
    ctx.bezierCurveTo(-size * 0.5, size * 0.45, -size * 0.55, -size * 0.3, 0, -size * 0.6);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function drawBlossom(ctx, x, y, radius, rotation, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = color;
    const petals = 5;
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petals);
      ctx.beginPath();
      ctx.ellipse(0, -radius * 0.55, radius * 0.34, radius * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.fillStyle = "#ff8fab";
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  class FloatingHeartsBackground {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext("2d");
      this.hearts = [];
      this.petals = [];
      this.blossoms = [];
      this.rafId = null;
      this.width = 0;
      this.height = 0;
      this.resize = this.resize.bind(this);
      this.loop = this.loop.bind(this);

      this.resize();
      window.addEventListener("resize", this.resize);
      this.initParticles();
      this.loop();
    }

    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.width = window.innerWidth;
      this.height = window.innerHeight;
      this.canvas.width = Math.floor(this.width * dpr);
      this.canvas.height = Math.floor(this.height * dpr);
      this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    initParticles() {
      const isMobile = this.width < 600;
      const heartCount = isMobile ? 8 : 13;
      const petalCount = isMobile ? 10 : 16;
      const blossomCount = isMobile ? 4 : 6;

      this.hearts = Array.from({ length: heartCount }, () => this.createHeart(true));
      this.petals = Array.from({ length: petalCount }, () => this.createPetal(true));
      this.blossoms = Array.from({ length: blossomCount }, () => this.createBlossom());
    }

    createHeart(randomY) {
      const colors = ["#ff7aa2", "#ff9ebb", "#e63956", "#ffc2d6"];
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : this.height + 24,
        size: 9 + Math.random() * 11,
        speedY: 0.3 + Math.random() * 0.45,
        swayAmp: 0.25 + Math.random() * 0.5,
        swayFreq: 0.008 + Math.random() * 0.01,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.14 + Math.random() * 0.2,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    }

    createPetal(randomY) {
      const colors = ["#ffc8da", "#ffe0eb", "#ffffff", "#ffb3c6"];
      return {
        x: Math.random() * this.width,
        y: randomY ? Math.random() * this.height : -20,
        size: 8 + Math.random() * 9,
        speedY: 0.38 + Math.random() * 0.55,
        driftX: (Math.random() - 0.35) * 0.45,
        swayFreq: 0.01 + Math.random() * 0.014,
        phase: Math.random() * Math.PI * 2,
        rot: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        alpha: 0.35 + Math.random() * 0.32,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    }

    createBlossom() {
      const colors = ["#ffd6e4", "#ffeaf1", "#ffffff"];
      return {
        x: 30 + Math.random() * Math.max(100, this.width - 60),
        y: 30 + Math.random() * Math.max(100, this.height - 60),
        maxRadius: 9 + Math.random() * 7,
        life: Math.random(),
        speed: 0.002 + Math.random() * 0.002,
        rot: Math.random() * Math.PI * 2,
        color: colors[Math.floor(Math.random() * colors.length)],
      };
    }

    loop() {
      const ctx = this.ctx;
      ctx.clearRect(0, 0, this.width, this.height);

      // Small blooming flowers
      for (let i = 0; i < this.blossoms.length; i++) {
        const b = this.blossoms[i];
        b.life += b.speed;
        if (b.life >= 1) {
          this.blossoms[i] = this.createBlossom();
          this.blossoms[i].life = 0;
          continue;
        }
        const scale = Math.sin(b.life * Math.PI);
        ctx.save();
        ctx.globalAlpha = scale * 0.36;
        drawBlossom(ctx, b.x, b.y, b.maxRadius * (0.4 + 0.6 * scale), b.rot + b.life * 0.5, b.color);
        ctx.restore();
      }

      // Falling flower petals
      for (let i = 0; i < this.petals.length; i++) {
        const p = this.petals[i];
        p.y += p.speedY;
        p.phase += p.swayFreq;
        p.x += p.driftX + Math.sin(p.phase) * 0.5;
        p.rot += p.rotSpeed;

        if (p.y > this.height + 24) {
          this.petals[i] = this.createPetal(false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = p.alpha;
        drawPetal(ctx, p.x, p.y, p.size, p.rot, p.color);
        ctx.restore();
      }

      // Floating small hearts
      for (let i = 0; i < this.hearts.length; i++) {
        const h = this.hearts[i];
        h.y -= h.speedY;
        h.phase += h.swayFreq;
        h.x += Math.sin(h.phase) * h.swayAmp;

        if (h.y < -30) {
          this.hearts[i] = this.createHeart(false);
          continue;
        }

        ctx.save();
        ctx.globalAlpha = h.alpha;
        ctx.fillStyle = h.color;
        drawHeartPath(ctx, h.x, h.y, h.size);
        ctx.fill();
        ctx.restore();
      }

      this.rafId = requestAnimationFrame(this.loop);
    }
  }

  window.RomanticAnimations = {
    FloatingHeartsBackground,
  };
})();
