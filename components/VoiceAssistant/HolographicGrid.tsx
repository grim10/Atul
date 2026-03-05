import React from 'react';

const gridStyle: React.CSSProperties = {
    position: 'absolute',
    inset: 0,
    backgroundSize: '40px 40px',
    backgroundPosition: '0 0',
};

const HolographicGrid: React.FC = () => {
    return (
        <div className="absolute inset-0 z-0 overflow-hidden">
            {/* Base radial glow */}
            <div
                className="absolute inset-0"
                style={{ background: 'radial-gradient(circle at center, rgba(0, 240, 255, 0.1), transparent 60%)' }}
            />
            {/* Fine grid */}
            <div
                style={{
                    ...gridStyle,
                    backgroundImage: `
                        linear-gradient(rgba(0, 240, 255, 0.07) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 240, 255, 0.07) 1px, transparent 1px)
                    `,
                    animation: 'pan 30s linear infinite',
                }}
            />
            {/* Medium grid */}
            <div
                style={{
                    ...gridStyle,
                    backgroundSize: '120px 120px',
                    backgroundImage: `
                        linear-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px),
                        linear-gradient(90deg, rgba(0, 240, 255, 0.1) 1px, transparent 1px)
                    `,
                    animation: 'pan 50s linear infinite reverse',
                }}
            />
             <style>
                {`
                @keyframes pan {
                    0% { background-position: 0 0; }
                    100% { background-position: 120px -120px; }
                }
                `}
            </style>
        </div>
    );
};

export default React.memo(HolographicGrid);