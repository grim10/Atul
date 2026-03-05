import React from 'react';

const BrainCircuitIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12h.01M15 12h.01M10.5 14.25h3M8.25 9.75h7.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75a7.5 7.5 0 0 0 15 0" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 0 0 9-9h-1.5a7.5 7.5 0 0 1-15 0H3a9 9 0 0 0 9 9z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6.75a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0v-1.5zM8.25 6.75a.75.75 0 0 0-1.5 0v1.5a.75.75 0 0 0 1.5 0v-1.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25" />
    </svg>
);

export default BrainCircuitIcon;