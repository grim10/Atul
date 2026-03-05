import React from 'react';

const RocketLaunchIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.63 2.25a14.98 14.98 0 00-12.12 6.16.983.983 0 001.35 1.35L4 10m11.59 4.37l-2.7-2.7m0 0a3 3 0 10-4.24-4.24 3 3 0 004.24 4.24z" />
    </svg>
);

export default RocketLaunchIcon;
