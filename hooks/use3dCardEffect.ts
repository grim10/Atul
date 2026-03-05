import React, { useState, RefObject } from 'react';

export const use3dCardEffect = (cardRef: RefObject<HTMLDivElement>) => {
    const [cardStyle, setCardStyle] = useState<React.CSSProperties>({});
    const [glowStyle, setGlowStyle] = useState<React.CSSProperties>({});

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!cardRef.current) return;
        
        const { clientX, clientY } = e;
        const { left, top, width, height } = cardRef.current.getBoundingClientRect();
        
        const x = clientX - left;
        const y = clientY - top;
        
        const mouseX = x / width;
        const mouseY = y / height;
        
        const rotateY = (mouseX - 0.5) * 2 * 12; // Rotate up to 12 degrees
        const rotateX = (mouseY - 0.5) * -2 * 12; // Rotate up to 12 degrees

        setCardStyle({
            transform: `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.05, 1.05, 1.05)`,
            transition: 'transform 0.1s ease-out',
        });

        setGlowStyle({
            opacity: 1,
            background: `radial-gradient(circle at ${x}px ${y}px, rgba(229, 9, 20, 0.25), transparent 40%)`,
            transition: 'opacity 0.1s ease-out',
        });
    };

    const handleMouseLeave = () => {
        setCardStyle({
            transform: 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
            transition: 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)',
        });
        setGlowStyle({
            opacity: 0,
            transition: 'opacity 0.5s ease-in-out',
        });
    };

    return { handleMouseMove, handleMouseLeave, cardStyle, glowStyle };
};