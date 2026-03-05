import React from 'react';

const LetsTalkIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} viewBox="0 0 24 24" fill="currentColor">
        <path d="M21.99 4c0-1.1-.89-2-1.99-2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h14l4 4-.01-18zM17.5 12.5h-2.5v2.5h-2v-2.5H10v-2h3V8h2v2.5h2.5v2z" />
    </svg>
);

export default LetsTalkIcon;