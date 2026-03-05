import React, { useRef, useState } from 'react';
import { useCountUp } from '../hooks/useCountUp';
import { useInView } from '../hooks/useInView';

interface StatItemProps {
  value: number;
  label: string;
  suffix?: string;
  isHighlighted?: boolean;
  onClick?: () => void;
  isClickable?: boolean;
}

const StatItem: React.FC<StatItemProps> = ({ value, label, suffix = '', isHighlighted, onClick, isClickable }) => {
  const animatedValue = useCountUp(value, { duration: 2500 });
  
  const content = (
    <>
      <p className="font-bebas text-5xl md:text-7xl font-black text-[var(--accent-primary)] text-shadow-lg">
        {Math.round(animatedValue)}{suffix}
      </p>
      <p className="text-xs md:text-sm font-semibold text-[var(--text-secondary)] uppercase tracking-widest mt-1 text-shadow">
        {label}
      </p>
    </>
  );

  return (
    <div
      className={`text-center transition-all duration-300 hover:scale-105 ${isClickable ? 'cursor-pointer' : ''} ${isHighlighted ? 'bg-[var(--accent-secondary)]/20 rounded-xl p-2 sm:p-4 -my-2 sm:-my-4' : 'p-2 sm:p-4'}`}
      onClick={onClick}
      title={isClickable ? "Hint: What's the story behind this number?" : undefined}
    >
      {content}
    </div>
  );
};

interface StatsProps {
    onOpenChartModal: () => void;
}

const Stats: React.FC<StatsProps> = ({ onOpenChartModal }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { threshold: 0.2 });
  const [statClicks, setStatClicks] = useState(0);
  const statClickTimeout = useRef<number | null>(null);

  const handleStatClick = () => {
      setStatClicks(prev => prev + 1);
      if (statClickTimeout.current) clearTimeout(statClickTimeout.current);
      
      if (statClicks + 1 >= 5) {
          onOpenChartModal();
          setStatClicks(0);
      } else {
          statClickTimeout.current = window.setTimeout(() => setStatClicks(0), 1500);
      }
  };
  
  return (
    <div ref={ref} className="relative z-20">
      <div className={`transition-opacity duration-1000 ${isInView ? 'opacity-100' : 'opacity-0'}`}>
        <div className="bg-gradient-to-r from-[var(--bg-main)]/80 via-[var(--accent-secondary)]/70 to-[var(--accent-primary)]/60 py-4 sm:py-6 backdrop-blur-sm">
          <div className="container mx-auto px-4 md:px-12">
              <div className="grid grid-cols-2 md:grid-cols-4 items-center justify-around gap-2 sm:gap-4">
                <StatItem value={9} label="Years Experience" suffix="+" isHighlighted/>
                <StatItem value={18} label="Annual Site Visits" suffix="M+" isHighlighted />
                <StatItem value={50} label="Team Members Led" suffix="+" isHighlighted/>
                <StatItem value={160} label="YoY Traffic Growth" suffix="%" isHighlighted onClick={handleStatClick} isClickable />
              </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Stats;