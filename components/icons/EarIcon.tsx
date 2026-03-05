import React from 'react';

const EarIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9a3 3 0 013-3v0a3 3 0 013 3v5a3 3 0 01-3 3v0a3 3 0 01-3-3V9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 9H7a5 5 0 000 10h2m4 0h2a5 5 0 000-10h-2" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9.5A3.5 3.5 0 0011.5 6v0" />
    </svg>
);

export default EarIcon;