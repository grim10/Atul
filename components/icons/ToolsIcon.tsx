import React from 'react';

const ToolsIcon: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 12.75a.75.75 0 110-1.5.75.75 0 010 1.5zM12 18.75a.75.75 0 110-1.5.75.75 0 010 1.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0l6.375 6.375m-6.375 0v4.5m0-4.5h4.5m0 0l6.375-6.375m-6.375 6.375L3.75 18.75m0-4.5h4.5m-4.5 0v4.5m0-4.5l6.375 6.375m6.375-6.375v4.5m0-4.5h-4.5m4.5 0l-6.375 6.375m6.375 0v4.5m0-4.5h-4.5m0 0l-6.375-6.375m6.375 6.375l-6.375 6.375" />
    </svg>
);

export default ToolsIcon;
