import React from 'react';
import { ABOUT_ME_DATA, PORTFOLIO_DATA, SKILL_CATEGORIES } from '../constants';
import PrinterIcon from '../components/icons/PrinterIcon';
import CodeIcon from '../components/icons/CodeIcon';
import LinkedinIcon from '../components/icons/LinkedinIcon';
import GithubIcon from '../components/icons/GithubIcon';
import MailIcon from '../components/icons/MailIcon';
import ArrowLeftIcon from '../components/icons/ArrowLeftIcon';
import { useAudio } from '../hooks/useAudio';

interface ResumePageProps {
  onNavigate: (path: string) => void;
}

// Helper to sort experiences chronologically
const getEndDate = (subtitle: string = ''): Date => {
    const dateMatch = subtitle.match(/\((.*)\)/);
    if (!dateMatch) return new Date(0);

    const dateRange = dateMatch[1];
    const endDateStr = dateRange.split(' - ')[1];

    if (endDateStr.toLowerCase() === 'present') {
        return new Date();
    }
    const [monthStr, yearStr] = endDateStr.split(' ');
    const monthIndex = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].indexOf(monthStr);
    return new Date(parseInt(yearStr), monthIndex);
};

const Section: React.FC<{title: string, children: React.ReactNode, className?: string}> = ({ title, children, className = '' }) => (
    <section className={`mt-6 ${className}`}>
        <h3 className="text-lg font-bold uppercase tracking-wider text-red-800 border-b-2 border-gray-300 pb-1 mb-3">{title}</h3>
        {children}
    </section>
);

const ResumePage: React.FC<ResumePageProps> = ({ onNavigate }) => {
    const { playSound } = useAudio();

    const handlePrint = () => {
        window.print();
    };

    const handleDownloadHtml = () => {
        const resumeNode = document.getElementById('resume-content');
        if (!resumeNode) return;

        const htmlContent = `
            <!DOCTYPE html>
            <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title>Atul Harsha - Resume</title>
                <script src="https://cdn.tailwindcss.com"></script>
                <link rel="preconnect" href="https://fonts.googleapis.com">
                <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
                <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
                <style>
                    body { 
                        font-family: 'Inter', sans-serif; 
                        font-weight: 400;
                        -webkit-print-color-adjust: exact;
                        print-color-adjust: exact;
                    }
                    .resume-link { color: #0000ee !important; text-decoration: underline; }
                    ul { list-style-position: inside; }
                </style>
            </head>
            <body class="bg-gray-100">
                <div class="max-w-4xl mx-auto p-8 bg-white text-gray-800">
                    ${resumeNode.innerHTML}
                </div>
            </body>
            </html>
        `;
        const blob = new Blob([htmlContent], { type: 'text/html' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'atul-harsha-resume.html';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    const experienceItems = PORTFOLIO_DATA
        .filter(item => item.category === 'Experience' && item.id !== 6) // Exclude education
        // FIX: Correctly compare dates by converting them to numbers using getTime() before subtraction.
        .sort((a, b) => getEndDate(b.subtitle).getTime() - getEndDate(a.subtitle).getTime());
        
    const projectItems = PORTFOLIO_DATA.filter(item => item.category === 'Project');
    const educationItem = PORTFOLIO_DATA.find(item => item.id === 6);

    return (
        <div className="bg-gray-800 min-h-screen p-4 sm:p-8 flex flex-col items-center">
            <button
                onClick={() => onNavigate('#/')}
                onMouseEnter={() => playSound('hover-sound')}
                className="fixed top-4 left-4 bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-colors no-print z-50"
                title="Back to Portfolio"
                aria-label="Back to Portfolio"
            >
                <ArrowLeftIcon />
            </button>
            <div className="fixed top-4 right-4 flex flex-col space-y-2 no-print z-50">
                 <button onClick={handlePrint} onMouseEnter={() => playSound('hover-sound')} className="bg-red-600 text-white p-3 rounded-full shadow-lg hover:bg-red-700 transition-colors" title="Save as PDF">
                    <PrinterIcon />
                </button>
                <button onClick={handleDownloadHtml} onMouseEnter={() => playSound('hover-sound')} className="bg-slate-600 text-white p-3 rounded-full shadow-lg hover:bg-slate-700 transition-colors" title="Download HTML">
                    <CodeIcon />
                </button>
            </div>
            
            <main id="resume-content" className="resume-body max-w-4xl w-full bg-white text-gray-800 p-6 sm:p-10 shadow-2xl">
                {/* Header */}
                <header className="text-center pb-6 border-b-2 border-gray-200">
                    <h1 className="text-4xl font-bold text-gray-900">{ABOUT_ME_DATA.name}</h1>
                    <h2 className="text-xl font-semibold text-red-700 mt-1">{ABOUT_ME_DATA.title}</h2>
                    <div className="mt-2 flex justify-center items-center flex-wrap gap-x-4 gap-y-1 text-sm text-gray-600">
                         <a href={ABOUT_ME_DATA.links.email} className="flex items-center space-x-1 hover:text-red-700 resume-link"><MailIcon /> <span>atul.harsha@gmail.com</span></a>
                         <span className="hidden sm:inline">|</span>
                         <a href={ABOUT_ME_DATA.links.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 hover:text-red-700 resume-link"><LinkedinIcon /> <span>linkedin.com/in/atul-harsha</span></a>
                         <span className="hidden sm:inline">|</span>
                         <a href={ABOUT_ME_DATA.links.github} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1 hover:text-red-700 resume-link"><GithubIcon /> <span>github.com/grim10</span></a>
                    </div>
                </header>

                <Section title="Professional Summary">
                    <p className="text-gray-700 leading-relaxed text-justify">{ABOUT_ME_DATA.summary.join(' ')}</p>
                </Section>
                
                <Section title="Skills">
                     <div className="space-y-2 text-sm">
                        {SKILL_CATEGORIES.map(category => (
                            <div key={category.title}>
                                <h4 className="font-bold text-gray-800">{category.title}:</h4>
                                <p className="text-gray-700 leading-relaxed">
                                    {category.skills.map(skill => skill.name).join(', ')}
                                </p>
                            </div>
                        ))}
                     </div>
                </Section>

                <Section title="Professional Experience">
                    <div className="space-y-5">
                        {experienceItems.map(item => (
                            <div key={item.id}>
                                <div className="flex justify-between items-baseline flex-wrap">
                                    <h4 className="text-md font-bold text-gray-900">{item.title}, <span className="font-semibold text-gray-700">{item.subtitle?.split(' (')[0]}</span></h4>
                                    <p className="text-sm font-medium text-gray-600">{item.subtitle?.match(/\((.*)\)/)?.[1]}</p>
                                </div>
                                <ul className="mt-1 list-disc list-outside space-y-1 pl-5 text-sm text-gray-700">
                                    {item.details.map((detail, index) => (
                                        <li key={index}>{detail}</li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </Section>

                 <Section title="Selected Projects">
                    <div className="space-y-4">
                        {projectItems.slice(0, 3).map(item => (
                             <div key={item.id}>
                                <h4 className="text-md font-bold text-gray-900">{item.title}</h4>
                                <p className="mt-1 text-sm text-gray-600">{item.description}</p>
                                <p className="mt-1 text-xs text-gray-500">
                                    <span className="font-semibold">Technologies:</span> {item.tags.filter(t => !t.startsWith('micro:') && !t.startsWith('rel:')).join(', ')}
                                </p>
                            </div>
                        ))}
                    </div>
                </Section>

                {educationItem && (
                    <Section title="Education" className="print:break-before-page">
                        <div>
                            <div className="flex justify-between items-baseline">
                                <h4 className="text-md font-bold text-gray-900">{educationItem.title}</h4>
                                <p className="text-sm font-medium text-gray-600">{educationItem.subtitle?.match(/\((.*)\)/)?.[1]}</p>
                            </div>
                            <p className="text-md font-semibold text-gray-700">{educationItem.subtitle?.split(' (')[0]}</p>
                        </div>
                    </Section>
                )}
            </main>
        </div>
    );
};

export default ResumePage;