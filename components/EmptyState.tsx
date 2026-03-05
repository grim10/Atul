import React from 'react';
import PlusIcon from './icons/PlusIcon';

interface EmptyStateProps {
    title: string;
    message: string;
}

const EmptyState: React.FC<EmptyStateProps> = ({ title, message }) => {
    return (
        <section className="group/carousel relative">
            <h3 className="text-2xl font-bold mb-4 text-white pl-4 md:pl-12">{title}</h3>
            <div className="pl-4 md:pl-12">
                <div className="flex items-center justify-center h-48 bg-slate-900/50 rounded-md border-2 border-dashed border-slate-700">
                    <div className="text-center text-slate-400">
                        <PlusIcon />
                        <p className="mt-2 font-semibold">{message}</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default EmptyState;
