import React from 'react';

const FilmIcon: React.FC<{ className?: string }> = ({ className = "w-6 h-6" }) => (
    <svg xmlns="http://www.w3.org/2000/svg" className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3.75v3.75m-3.75-3.75v3.75m-3.75-3.75v3.75m9.75-15l-2.172 2.172a4.5 4.5 0 00-6.364 6.364l2.172 2.172" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 7.5l2.172-2.172a4.5 4.5 0 00-6.364-6.364L10.5 1.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M18 10.5h.008v.008H18V10.5z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 18h.008v.008H10.5V18z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h12A2.25 2.25 0 0120.25 6v12A2.25 2.25 0 0118 20.25H6A2.25 2.25 0 013.75 18V6z" />
    </svg>
);

export default FilmIcon;