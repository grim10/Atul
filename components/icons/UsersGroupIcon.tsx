import React from 'react';

const UsersGroupIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m-7.5-2.962c.51.056 1.02.083 1.531.083m-1.531-.083a9.094 9.094 0 0 1-3.741-.479 3 3 0 0 1-4.682-2.72m7.5-2.962c-.51.056-1.02.083-1.531.083m1.531.083a9.094 9.094 0 0 0 3.741.479 3 3 0 0 0 4.682 2.72M12 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0z" />
    </svg>
);

export default UsersGroupIcon;