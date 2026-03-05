import React from 'react';

const LightbulbIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-11.25H10.5a6.01 6.01 0 001.5 11.25v.003zM7.5 14.25H16.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 21.75h4.5" />
    </svg>
);

export default LightbulbIcon;