import React, { useEffect, useRef } from 'react';

export default function ConfettiCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId;
    let particles = [];
    let fireworks = [];
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Particle templates
    class ConfettiParticle {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.size = Math.random() * 8 + 6;
        this.color = color;
        this.speedX = Math.random() * 8 - 4;
        this.speedY = Math.random() * -10 - 5; // upward burst
        this.gravity = 0.2;
        this.rotation = Math.random() * 360;
        this.rotationSpeed = Math.random() * 10 - 5;
        this.opacity = 1;
        this.fade = Math.random() * 0.015 + 0.01;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        this.speedY += this.gravity;
        this.rotation += this.rotationSpeed;
        this.opacity -= this.fade;
      }

      draw() {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate((this.rotation * Math.PI) / 180);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
        ctx.restore();
      }
    }

    class FireworkSpark {
      constructor(x, y, color) {
        this.x = x;
        this.y = y;
        this.color = color;
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 6 + 2;
        this.speedX = Math.cos(angle) * speed;
        this.speedY = Math.sin(angle) * speed;
        this.gravity = 0.12;
        this.friction = 0.98;
        this.size = Math.random() * 3 + 2;
        this.opacity = 1;
        this.fade = Math.random() * 0.015 + 0.015;
      }

      update() {
        this.speedX *= this.friction;
        this.speedY *= this.friction;
        this.speedY += this.gravity;
        this.x += this.speedX;
        this.y += this.speedY;
        this.opacity -= this.fade;
      }

      draw() {
        ctx.save();
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = this.color;
        ctx.globalAlpha = Math.max(0, this.opacity);
        ctx.shadowBlur = 6;
        ctx.shadowColor = this.color;
        ctx.fill();
        ctx.restore();
      }
    }

    const confettiColors = [
      '#ff0844', '#ffb199', '#00f2fe', '#4facfe', 
      '#fbc2eb', '#a18cd1', '#ffea00', '#2ecc71', '#e74c3c'
    ];

    const spawnConfetti = (x, y) => {
      const count = 100;
      for (let i = 0; i < count; i++) {
        const color = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        particles.push(new ConfettiParticle(x, y, color));
      }
    };

    const spawnFireworks = (x, y) => {
      const count = 60;
      const themeColors = ['#ff0844', '#00f2fe', '#fbc2eb', '#ffea00', '#ff007f'];
      const baseColor = themeColors[Math.floor(Math.random() * themeColors.length)];
      for (let i = 0; i < count; i++) {
        const color = Math.random() > 0.3 ? baseColor : themeColors[Math.floor(Math.random() * themeColors.length)];
        fireworks.push(new FireworkSpark(x, y, color));
      }
    };

    // Animation Loop
    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Confetti updates
      particles = particles.filter(p => p.opacity > 0);
      particles.forEach(p => {
        p.update();
        p.draw();
      });

      // Fireworks updates
      fireworks = fireworks.filter(f => f.opacity > 0);
      fireworks.forEach(f => {
        f.update();
        f.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    // Event handlers
    const handleConfettiTrigger = (e) => {
      const x = e.detail?.x !== undefined ? e.detail.x : width / 2;
      const y = e.detail?.y !== undefined ? e.detail.y : height / 2;
      spawnConfetti(x, y);
    };

    const handleFireworksTrigger = (e) => {
      const x = e.detail?.x !== undefined ? e.detail.x : Math.random() * width;
      const y = e.detail?.y !== undefined ? e.detail.y : Math.random() * (height * 0.6);
      spawnFireworks(x, y);
    };

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('trigger-confetti', handleConfettiTrigger);
    window.addEventListener('trigger-fireworks', handleFireworksTrigger);
    window.addEventListener('resize', handleResize);

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('trigger-confetti', handleConfettiTrigger);
      window.removeEventListener('trigger-fireworks', handleFireworksTrigger);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: 99999,
      }}
    />
  );
}
