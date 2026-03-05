import React from 'react';

const LeadershipIcon: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 003.741-.479 3 3 0 00-4.682-2.72m-7.5-2.962c.51.056 1.02.083 1.531.083m-1.531-.083a9.094 9.094 0 01-3.741-.479 3 3 0 01-4.682-2.72m7.5-2.962c-.51.056-1.02.083-1.531.083m1.531.083a9.094 9.094 0 003.741.479 3 3 0 004.682 2.72M12 12a3 3 0 11-6 0 3 3 0 016 0zM12 12a3 3 0 100 6 3 3 0 000-6z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 3.75a9 9 0 100 16.5 9 9 0 000-16.5z" />
    </svg>
);

export default LeadershipIcon;
