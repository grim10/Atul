import React from 'react';

const DataScienceIcon: React.FC<{ className?: string }> = ({ className = "w-full h-full" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 014.01 20.987a48.627 48.627 0 01.491-4.497 60.437 60.437 0 00-.49-6.347m-4.497 4.497c-.328.213-.67.433-.993.662a48.628 48.628 0 01-2.14-2.14c.229-.323.449-.664.662-.993m6.347-.491c.213.328.433.67.662.993a48.628 48.628 0 012.14-2.14c-.323-.229-.664-.449-.993-.662M19.74 10.147a60.437 60.437 0 00.49-6.347A48.627 48.627 0 0120 2.013a48.627 48.627 0 01-.491 4.497 60.437 60.437 0 00.49 6.347m4.497-4.497c.328-.213.67-.433.993-.662a48.628 48.628 0 00-2.14-2.14c-.229.323-.449.664-.662.993m-6.347.491c-.213-.328-.433-.67-.662-.993a48.628 48.628 0 00-2.14 2.14c.323.229.664.449.993.662" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.372a4.5 4.5 0 014.5 4.5v1.5a4.5 4.5 0 11-9 0v-1.5a4.5 4.5 0 014.5-4.5z" />
    </svg>
);

export default DataScienceIcon;
