import React from 'react';
import CloseIcon from '../icons/CloseIcon';

interface ChartModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const chartData = [
  { month: 'Jan', visits: 100, event: null },
  { month: 'Feb', visits: 120, event: null },
  { month: 'Mar', visits: 180, event: "Launched SEO Pillar Strategy" },
  { month: 'Apr', visits: 250, event: null },
  { month: 'May', visits: 350, event: "A/B Tested Hero Component" },
  { month: 'Jun', visits: 420, event: null },
];

const ChartModal: React.FC<ChartModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const maxValue = Math.max(...chartData.map(d => d.visits));

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="chart-title"
    >
      <div
        className="bg-[var(--bg-secondary)] w-full max-w-3xl rounded-lg shadow-2xl border border-slate-700 flex flex-col"
        onClick={e => e.stopPropagation()}
      >
        <header className="flex items-center justify-between p-4 border-b border-slate-700">
            <h2 id="chart-title" className="text-xl font-bold text-[var(--text-primary)]">Data Deep Dive: Site Visits & Key Initiatives</h2>
            <button onClick={onClose} className="text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                <CloseIcon />
            </button>
        </header>
        <div className="p-6">
            <div className="w-full h-80">
                <svg width="100%" height="100%" viewBox="0 0 500 300">
                    {/* Y-axis lines */}
                    {[...Array(5)].map((_, i) => (
                        <line key={i} x1="30" y1={(i * 60) + 20} x2="480" y2={(i * 60) + 20} stroke="var(--text-muted)" strokeOpacity="0.2" strokeWidth="1" />
                    ))}
                    
                    {/* Bars and text */}
                    {chartData.map((d, i) => {
                        const barHeight = (d.visits / maxValue) * 260;
                        const x = i * 75 + 50;
                        const y = 280 - barHeight;
                        return (
                            <g key={d.month}>
                                <rect 
                                    x={x} 
                                    y={y} 
                                    width="40" 
                                    height={barHeight} 
                                    fill="var(--accent-primary)"
                                    className="transition-all duration-500"
                                >
                                  <animate attributeName="height" from="0" to={barHeight} dur="0.8s" fill="freeze" begin={`${i * 0.1}s`} />
                                  <animate attributeName="y" from="280" to={y} dur="0.8s" fill="freeze" begin={`${i * 0.1}s`} />
                                </rect>
                                <text x={x + 20} y="295" textAnchor="middle" fill="var(--text-secondary)" fontSize="12">{d.month}</text>
                                {d.event && (
                                    <g>
                                        <line x1={x + 20} y1={y} x2={x + 20} y2={y - 20} stroke="var(--text-secondary)" strokeWidth="1" />
                                        <text x={x + 20} y={y - 25} textAnchor="middle" fill="var(--text-primary)" fontSize="10">{d.event}</text>
                                    </g>
                                )}
                            </g>
                        );
                    })}
                     <line x1="30" y1="280" x2="480" y2="280" stroke="var(--text-muted)" strokeWidth="2" />
                </svg>
            </div>
        </div>
      </div>
    </div>
  );
};

export default ChartModal;
