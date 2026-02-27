import React, { useEffect, useRef, useCallback, useState } from 'react';

/**
 * FloatingParticles — Canvas-based particle background.
 * Particles float with mouse-reactive glow and attraction/repulsion.
 * Recreates Framer FloatingParticlesBackground.
 */
const FloatingParticles = ({
    particleCount = 60,
    particleSize = 2,
    particleOpacity = 0.5,
    glowIntensity = 12,
    movementSpeed = 0.3,
    mouseInfluence = 120,
    backgroundColor = 'transparent',
    particleColor = '#4ade80',
    mouseGravity = 'repel',
    className = '',
}) => {
    const canvasRef = useRef(null);
    const containerRef = useRef(null);
    const mouseRef = useRef({ x: -999, y: -999 });
    const particlesRef = useRef([]);
    const animRef = useRef(null);

    const hexToRgb = (hex) => {
        const h = hex.replace('#', '');
        return {
            r: parseInt(h.substring(0, 2), 16),
            g: parseInt(h.substring(2, 4), 16),
            b: parseInt(h.substring(4, 6), 16),
        };
    };

    const initParticles = useCallback((w, h) => {
        return Array.from({ length: particleCount }, () => ({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * movementSpeed,
            vy: (Math.random() - 0.5) * movementSpeed,
            size: Math.random() * particleSize + 0.5,
            opacity: particleOpacity,
            baseOpacity: particleOpacity,
            glowMul: 1,
        }));
    }, [particleCount, particleSize, particleOpacity, movementSpeed]);

    useEffect(() => {
        const canvas = canvasRef.current;
        const container = containerRef.current;
        if (!canvas || !container) return;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            const r = container.getBoundingClientRect();
            const dpr = window.devicePixelRatio || 1;
            canvas.width = r.width * dpr;
            canvas.height = r.height * dpr;
            canvas.style.width = r.width + 'px';
            canvas.style.height = r.height + 'px';
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

            if (particlesRef.current.length === 0) {
                particlesRef.current = initParticles(r.width, r.height);
            }
        };

        resize();
        const rObs = new ResizeObserver(resize);
        rObs.observe(container);

        const rgb = hexToRgb(particleColor);

        const animate = () => {
            const w = container.getBoundingClientRect().width;
            const h = container.getBoundingClientRect().height;
            ctx.clearRect(0, 0, w, h);

            const mx = mouseRef.current.x;
            const my = mouseRef.current.y;

            particlesRef.current.forEach((p) => {
                const dx = mx - p.x;
                const dy = my - p.y;
                const dist = Math.sqrt(dx * dx + dy * dy);

                if (dist < mouseInfluence && dist > 0) {
                    const force = (mouseInfluence - dist) / mouseInfluence;
                    const nx = dx / dist;
                    const ny = dy / dist;
                    const g = force * 0.05;

                    if (mouseGravity === 'attract') {
                        p.vx += nx * g; p.vy += ny * g;
                    } else if (mouseGravity === 'repel') {
                        p.vx -= nx * g; p.vy -= ny * g;
                    }

                    p.opacity = Math.min(1, p.baseOpacity + force * 0.4);
                    p.glowMul = 1 + force * 2;
                } else {
                    p.opacity = Math.max(p.baseOpacity * 0.4, p.opacity - 0.015);
                    p.glowMul = Math.max(1, p.glowMul * 0.97);
                }

                p.x += p.vx; p.y += p.vy;
                p.vx *= 0.995; p.vy *= 0.995;

                // Wrap
                if (p.x < -10) p.x = w + 10;
                if (p.x > w + 10) p.x = -10;
                if (p.y < -10) p.y = h + 10;
                if (p.y > h + 10) p.y = -10;

                // Draw
                const glow = glowIntensity * p.glowMul;
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(${rgb.r},${rgb.g},${rgb.b},${p.opacity})`;
                ctx.shadowBlur = glow;
                ctx.shadowColor = `rgba(${rgb.r},${rgb.g},${rgb.b},${p.opacity * 0.7})`;
                ctx.fill();
                ctx.shadowBlur = 0;
            });

            animRef.current = requestAnimationFrame(animate);
        };

        animRef.current = requestAnimationFrame(animate);

        const handleMove = (e) => {
            const rect = container.getBoundingClientRect();
            mouseRef.current = { x: e.clientX - rect.left, y: e.clientY - rect.top };
        };
        const handleLeave = () => { mouseRef.current = { x: -999, y: -999 }; };

        container.addEventListener('mousemove', handleMove);
        container.addEventListener('mouseleave', handleLeave);

        return () => {
            cancelAnimationFrame(animRef.current);
            rObs.disconnect();
            container.removeEventListener('mousemove', handleMove);
            container.removeEventListener('mouseleave', handleLeave);
        };
    }, [particleColor, mouseInfluence, mouseGravity, glowIntensity, initParticles]);

    return (
        <div
            ref={containerRef}
            className={`absolute inset-0 overflow-hidden pointer-events-auto ${className}`}
            style={{ backgroundColor }}
        >
            <canvas ref={canvasRef} className="absolute inset-0" />
        </div>
    );
};

export default FloatingParticles;
