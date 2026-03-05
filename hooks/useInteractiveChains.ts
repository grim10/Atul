import React, { useEffect, useRef } from 'react';
import { useAudio } from './useAudio';

type Theme = 'dark' | 'light' | 'cyberpunk';

type ConduitState = {
    total: number;
    active: number;
};

const themeColors: Record<Theme, { stack: string; ball: string; constraint: string; ballHighlight: string; conduit: string; conduitGlow: string; core: string; coreGlow: string; }> = {
    dark: { stack: '#475569', ball: '#b91c1c', constraint: '#9ca3af', ballHighlight: '#ef4444', conduit: '#38bdf8', conduitGlow: 'rgba(56, 189, 248, 0.7)', core: '#f43f5e', coreGlow: 'rgba(244, 63, 94, 0.7)' },
    light: { stack: '#94a3b8', ball: '#dc2626', constraint: '#6b7280', ballHighlight: '#f87171', conduit: '#0ea5e9', conduitGlow: 'rgba(14, 165, 233, 0.7)', core: '#ef4444', coreGlow: 'rgba(239, 68, 68, 0.7)' },
    cyberpunk: { stack: '#334155', ball: '#c026d3', constraint: '#00f0ff', ballHighlight: '#ff00c1', conduit: '#00f0ff', conduitGlow: 'rgba(0, 240, 255, 0.7)', core: '#ff00c1', coreGlow: 'rgba(255, 0, 193, 0.7)' },
};

const materials = {
    wood: { health: 100, density: 0.005, color: (theme: Theme) => themeColors[theme].stack, breakSound: 'block-break-sound' },
    stone: { health: 250, density: 0.01, color: () => '#6b7280', breakSound: 'stone-impact-sound' },
    glass: { health: 20, density: 0.003, color: () => 'rgba(173, 216, 230, 0.4)', breakSound: 'glass-break-sound' },
    conduit: { health: 1, density: 0.008 },
    core: { health: 1, density: 0.02 },
};

export const useInteractiveChains = (
    containerRef: React.RefObject<HTMLElement>,
    theme: string,
    onReveal: () => void,
    setPlatformData: (data: { x: number; y: number; width: number; height: number; }) => void,
    onStateUpdate: (state: ConduitState) => void,
) => {
    const refs = useRef({
        engine: null as any,
        runner: null as any,
        slingshotBall: null as any,
        slingshotConstraint: null as any,
        isFiring: false,
        anchor: { x: 0, y: 0 },
        shake: { magnitude: 0 },
        conduitBodies: [] as any[],
        signalCoreBody: null as any,
        activeConduits: new Set<number>(),
        allConduitsActivated: false,
        cleanup: () => {},
    }).current;
    
    const { playSound } = useAudio();

    useEffect(() => {
        if (!containerRef.current || !window.Matter) return;
        
        let animationFrameId: number;
        let revealed = false;

        const container = containerRef.current;
        const currentTheme = (theme as Theme) || 'dark';
        const colors = themeColors[currentTheme];

        const { Engine, Runner, Composite, Body, Constraint, Bodies, Events, Query } = window.Matter;

        const width = container.clientWidth;
        const height = container.clientHeight;

        const engine = Engine.create({ gravity: { y: 1 } });
        refs.engine = engine;
        
        const canvas = document.createElement('canvas');
        container.appendChild(canvas);
        canvas.width = width;
        canvas.height = height;
        const context = canvas.getContext('2d')!;

        const runner = Runner.create();
        
        const wallOptions = { isStatic: true, render: { visible: false } };
        Composite.add(engine.world, [
            Bodies.rectangle(width / 2, height + 25, width, 50, wallOptions),
            Bodies.rectangle(width + 25, height / 2, 50, height, wallOptions),
            Bodies.rectangle(-25, height / 2, 50, height, wallOptions)
        ]);
        
        const boxSize = Math.max(20, Math.min(35, width / 25));
        const structure = [];
        const layout = [
            "        ",
            "   C    ",
            "  SWS   ",
            " SWGWS  ",
            "SSWGWS ",
            "S WC W S",
            "SWSOGWS ",
            "SSSSSSS ",
        ];

        const layoutWidth = layout[0].length * boxSize;
        const startX = width * 0.75 - layoutWidth / 2;
        const startY = height - layout.length * boxSize - boxSize;

        for (let row = 0; row < layout.length; row++) {
            for (let col = 0; col < layout[row].length; col++) {
                const char = layout[row][col];
                if (char === ' ') continue;

                const x = startX + col * boxSize;
                const y = startY + row * boxSize;
                let body;
                
                const createBody = (type: 'wood' | 'stone' | 'glass' | 'conduit' | 'core', isStatic = false) => {
                    const material = materials[type];
                    const options: any = { 
                        restitution: 0.1, friction: 0.8, density: material.density,
                        isStatic,
                        custom: { type, health: material.health, initialHealth: material.health } 
                    };
                    if (type === 'core') {
                        return Bodies.circle(x, y, boxSize / 1.5, options);
                    }
                    return Bodies.rectangle(x, y, boxSize, boxSize, options);
                };

                switch (char) {
                    case 'W': body = createBody('wood'); break;
                    case 'S': body = createBody('stone'); break;
                    case 'G': body = createBody('glass'); break;
                    case 'C': body = createBody('conduit'); refs.conduitBodies.push(body); break;
                    case 'O': body = createBody('core'); refs.signalCoreBody = body; break;
                    default: body = null;
                }
                if (body) structure.push(body);
            }
        }
        onStateUpdate({ total: refs.conduitBodies.length, active: 0 });
        Composite.add(engine.world, structure);

        const platformWidth = layoutWidth;
        const platformY = height - boxSize / 2;
        setPlatformData({ x: startX, y: platformY - boxSize * 2, width: platformWidth, height: boxSize * 2 });

        const ballSize = Math.min(35, width / 18);
        refs.anchor = { x: width * 0.2, y: height * 0.4 };

        const resetSlingshot = () => {
            if (refs.slingshotBall) Composite.remove(engine.world, refs.slingshotBall);
            if (refs.slingshotConstraint) Composite.remove(engine.world, refs.slingshotConstraint);

            const ball = Bodies.circle(refs.anchor.x, refs.anchor.y, ballSize, { density: 0.05, frictionAir: 0.005, restitution: 0.6, custom: { type: 'ball' } });
            refs.slingshotBall = ball;
            const constraint = Constraint.create({
                pointA: refs.anchor,
                bodyB: ball,
                stiffness: 0.1,
                damping: 0.05,
                custom: { type: 'chain' }
            });
            refs.slingshotConstraint = constraint;
            Composite.add(engine.world, [ball, constraint]);
        };

        resetSlingshot();

        Events.on(engine, 'collisionStart', (event) => {
            event.pairs.forEach(pair => {
                const [bodyA, bodyB] = [pair.bodyA, pair.bodyB];
                const processCollision = (target: any, other: any) => {
                    if (other.custom?.type !== 'ball') return;
                    
                    const intensity = pair.collision.speed;
                    const type = target.custom.type;
                    
                    if (intensity < 1) return;
                    
                    if (type === 'conduit' && !refs.activeConduits.has(target.id)) {
                        playSound('conduit-activate-sound');
                        refs.activeConduits.add(target.id);
                        onStateUpdate({ total: refs.conduitBodies.length, active: refs.activeConduits.size });
                        if (refs.activeConduits.size === refs.conduitBodies.length) {
                            refs.allConduitsActivated = true;
                        }
                    } else if (type === 'core' && refs.allConduitsActivated && !revealed) {
                        revealed = true;
                        onReveal();
                        playSound('tower-activate-sound');
                    } else if (type === 'glass') {
                        playSound('explosion-sound');
                        Composite.remove(engine.world, target);
                        const nearby = Query.region(Composite.allBodies(engine.world), { min: { x: target.position.x - boxSize*2, y: target.position.y - boxSize*2 }, max: { x: target.position.x + boxSize*2, y: target.position.y + boxSize*2 } });
                        nearby.forEach(body => {
                            if (body !== target && !body.isStatic) {
                                const force = { x: (body.position.x - target.position.x) * 0.003, y: (body.position.y - target.position.y) * 0.003 };
                                Body.applyForce(body, body.position, force);
                            }
                        });
                    } else if (['wood', 'stone'].includes(type)) {
                        target.custom.health -= intensity * 5;
                        playSound(type === 'stone' ? 'stone-impact-sound' : 'block-impact-sound');
                        if (intensity > 10) {
                             if ('vibrate' in navigator) navigator.vibrate(50);
                             refs.shake.magnitude = Math.min(intensity, 15);
                        }

                        if (target.custom.health <= 0) {
                            playSound(materials[type as 'wood' | 'stone'].breakSound);
                            Composite.remove(engine.world, target);
                        }
                    }
                };
                if (bodyA.custom) processCollision(bodyA, bodyB);
                if (bodyB.custom) processCollision(bodyB, bodyA);
            });
        });
        
        const render = () => {
            const bodies = Composite.allBodies(engine.world);
            const constraints = Composite.allConstraints(engine.world);
            
            const shakeX = refs.shake.magnitude > 0.5 ? (Math.random() - 0.5) * refs.shake.magnitude : 0;
            const shakeY = refs.shake.magnitude > 0.5 ? (Math.random() - 0.5) * refs.shake.magnitude : 0;
            if(refs.shake.magnitude > 0.5) refs.shake.magnitude *= 0.9;

            context.save();
            context.translate(shakeX, shakeY);
            context.clearRect(-width, -height, width * 2, height * 2);

            constraints.forEach(c => { if (c.custom?.type === 'chain' && c.bodyB) { context.beginPath(); context.moveTo(c.pointA.x, c.pointA.y); context.lineTo(c.bodyB.position.x, c.bodyB.position.y); context.strokeStyle = colors.constraint; context.lineWidth = 3; context.stroke(); } });

            if (refs.isFiring) {
                const launchVx = (refs.anchor.x - refs.slingshotBall.position.x) * 0.12;
                const launchVy = (refs.anchor.y - refs.slingshotBall.position.y) * 0.12;
                
                const gravity = engine.world.gravity.y * engine.world.gravity.scale;
                context.setLineDash([4, 8]);
                context.strokeStyle = 'rgba(255, 255, 255, 0.5)';
                context.lineWidth = 2;
                context.beginPath();
                context.moveTo(refs.slingshotBall.position.x, refs.slingshotBall.position.y);
                let currentX = refs.slingshotBall.position.x; let currentY = refs.slingshotBall.position.y;
                let velX = launchVx; let velY = launchVy;
                for (let t = 0; t < 80; t++) { 
                    currentX += velX; 
                    currentY += velY; 
                    velY += gravity;
                    if (t % 4 === 0) context.lineTo(currentX, currentY); 
                }
                context.stroke();
                context.setLineDash([]);
            }

            refs.conduitBodies.forEach(body => {
                if(refs.activeConduits.has(body.id) && refs.signalCoreBody) {
                    context.beginPath();
                    context.moveTo(body.position.x, body.position.y);
                    context.lineTo(refs.signalCoreBody.position.x, refs.signalCoreBody.position.y);
                    context.strokeStyle = colors.conduitGlow;
                    context.lineWidth = 1.5;
                    context.stroke();
                }
            });

            bodies.forEach(body => {
                if (body.render.visible === false) return;
                context.beginPath(); body.vertices.forEach(v => context.lineTo(v.x, v.y)); context.closePath();
                const type = body.custom?.type;

                if (type === 'ball') {
                     const g = context.createRadialGradient(body.position.x - 10, body.position.y - 10, 5, body.position.x, body.position.y, ballSize); g.addColorStop(0, colors.ballHighlight); g.addColorStop(1, colors.ball); context.fillStyle = g; context.fill(); 
                } else if (['wood', 'stone', 'glass'].includes(type)) {
                    context.fillStyle = materials[type as 'wood' | 'stone' | 'glass'].color(currentTheme);
                    context.strokeStyle = 'rgba(0,0,0,0.3)'; context.lineWidth = 1; context.fill(); context.stroke();
                    const healthPercent = body.custom.health / body.custom.initialHealth;
                    if (healthPercent < 0.7) {
                        context.strokeStyle = 'rgba(0,0,0,0.4)'; context.lineWidth = 1.5; context.beginPath();
                        if (healthPercent < 0.7) { context.moveTo(body.vertices[0].x + 5, body.vertices[0].y + 5); context.lineTo(body.vertices[2].x - 5, body.vertices[2].y - 5); }
                        if (healthPercent < 0.4) { context.moveTo(body.vertices[1].x - 5, body.vertices[1].y + 5); context.lineTo(body.vertices[3].x + 5, body.vertices[3].y - 5); }
                        context.stroke();
                    }
                } else if (type === 'conduit') {
                    const isActive = refs.activeConduits.has(body.id);
                    context.fillStyle = colors.conduit;
                    context.shadowBlur = isActive ? 20 : 10;
                    context.shadowColor = colors.conduitGlow;
                    context.fill();
                    context.shadowBlur = 0;
                } else if (type === 'core') {
                    const isTarget = refs.allConduitsActivated;
                    const pulse = isTarget ? Math.sin(Date.now() * 0.01) * 5 + 15 : 0;
                    context.fillStyle = colors.core;
                    context.shadowBlur = isTarget ? pulse : 0;
                    context.shadowColor = colors.coreGlow;
                    context.fill();
                    context.shadowBlur = 0;
                }
            });
            
            context.restore();
            animationFrameId = requestAnimationFrame(render);
        };

        Runner.run(runner, engine);
        render();

        const handleMouseDown = (e: MouseEvent) => {
            if (!refs.slingshotBall) return;
            const mousePos = { x: e.offsetX, y: e.offsetY };
            const dist = Math.hypot(mousePos.x - refs.slingshotBall.position.x, mousePos.y - refs.slingshotBall.position.y);
            if (dist < ballSize * 1.5 && refs.slingshotConstraint) {
                refs.isFiring = true;
                container.style.cursor = 'grabbing';
            }
        };

        const handleMouseMove = (e: MouseEvent) => {
            if (refs.isFiring) {
                const mousePos = { x: e.offsetX, y: e.offsetY };
                const pullVector = { x: mousePos.x - refs.anchor.x, y: mousePos.y - refs.anchor.y };
                const pullDist = Math.hypot(pullVector.x, pullVector.y);
                const maxPull = width * 0.15;
                if (pullDist > maxPull) {
                    const scale = maxPull / pullDist;
                    pullVector.x *= scale;
                    pullVector.y *= scale;
                }
                Body.setPosition(refs.slingshotBall, { x: refs.anchor.x + pullVector.x, y: refs.anchor.y + pullVector.y });
            }
        };

        const handleMouseUp = () => {
            if (refs.isFiring) {
                refs.isFiring = false;
                const velocity = {
                    x: (refs.anchor.x - refs.slingshotBall.position.x) * 0.15,
                    y: (refs.anchor.y - refs.slingshotBall.position.y) * 0.15
                };
                if (refs.slingshotConstraint) {
                    Composite.remove(engine.world, refs.slingshotConstraint);
                    refs.slingshotConstraint = null;
                }
                Body.setStatic(refs.slingshotBall, false);
                Body.setVelocity(refs.slingshotBall, velocity);
                
                setTimeout(resetSlingshot, 5000); // Reset after 5 seconds
                container.style.cursor = 'grab';
            }
        };

        canvas.addEventListener('mousedown', handleMouseDown);
        canvas.addEventListener('mousemove', handleMouseMove);
        canvas.addEventListener('mouseup', handleMouseUp);
        canvas.addEventListener('mouseleave', handleMouseUp);

        refs.cleanup = () => {
            cancelAnimationFrame(animationFrameId);
            Runner.stop(runner);
            Composite.clear(engine.world, false);
            Engine.clear(engine);
            container.removeChild(canvas);
            canvas.removeEventListener('mousedown', handleMouseDown);
            canvas.removeEventListener('mousemove', handleMouseMove);
            canvas.removeEventListener('mouseup', handleMouseUp);
            canvas.removeEventListener('mouseleave', handleMouseUp);
        };

        return () => refs.cleanup();
    }, [containerRef, theme, onReveal, setPlatformData, onStateUpdate, playSound]);
};