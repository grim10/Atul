import React from 'react';

const CompassIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9 9 0 100-18 9 9 0 000 18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v2.25m0 13.5V21M3 12h2.25m13.5 0H21" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464L8.464 15.536M15.536 15.536L8.464 8.464" />
    </svg>
);

export default CompassIcon;
