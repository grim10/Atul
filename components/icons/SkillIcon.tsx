import React from 'react';

interface SkillIconProps {
  iconKey: string | undefined;
  className?: string;
}

const SkillIcon: React.FC<SkillIconProps> = ({ iconKey, className = "w-full h-full" }) => {
  const renderIcon = () => {
    switch (iconKey) {
      case 'teamLeadership':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path>
            <circle cx="9" cy="7" r="4"></circle>
            <path d="M23 21v-2a4 4 0 0 0-3-3.87"></path>
            <path d="M16 3.13a4 4 0 0 1 0 7.75"></path>
          </svg>
        );
      case 'analytics':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 20V10"></path>
            <path d="M18 20V4"></path>
            <path d="M6 20v-4"></path>
          </svg>
        );
      case 'contentStrategy':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
            <polyline points="14 2 14 8 20 8"></polyline>
            <line x1="16" y1="13" x2="8" y2="13"></line>
            <line x1="16" y1="17" x2="8" y2="17"></line>
            <polyline points="10 9 9 9 8 9"></polyline>
          </svg>
        );
      case 'product':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path>
            <polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline>
            <line x1="12" y1="22.08" x2="12" y2="12"></line>
          </svg>
        );
      case 'stakeholder':
         return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
        );
      case 'agile':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.5 2v6h-6"></path>
            <path d="M21.34 15.57a10 10 0 1 1-.46-9.07" />
          </svg>
        );
      case 'gen_ai':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10.083 9A6.002 6.002 0 0 0 9 13.917V21h6v-7.083A6.002 6.002 0 0 0 13.917 9h-3.834Z" />
            <path d="M12 3a2.914 2.914 0 0 1 2.917 2.917A2.914 2.914 0 0 1 12 8.833A2.914 2.914 0 0 1 9.083 5.917A2.914 2.914 0 0 1 12 3Z" />
          </svg>
        );
      case 'prompt':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M17 3a2.828 2.828 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5L17 3z"></path>
            <path d="m15 5 4 4"></path>
          </svg>
        );
      case 'data_viz':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
            <path d="M22 12A10 10 0 0 0 12 2v10z" />
          </svg>
        );
      case 'ml_pipeline':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 13.01V11a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v2.01" />
            <path d="M6 13V9" />
            <path d="M10 13V9" />
            <path d="M14 13V9" />
            <path d="M18 13V9" />
          </svg>
        );
      case 'python':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="m13.5 9-3 3 3 3" />
            <path d="m10.5 15 3-3-3-3" />
          </svg>
        );
      case 'seo':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            <line x1="11" y1="8" x2="14" y2="8"></line>
            <line x1="8" y1="11" x2="11" y2="11"></line>
            <line x1="11" y1="14" x2="14" y2="14"></line>
          </svg>
        );
      case 'ga4':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="12" y1="3" x2="12" y2="21"></line>
            <line x1="21" y1="12" x2="3" y2="12"></line>
          </svg>
        );
      case 'youtube':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
            <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
          </svg>
        );
      case 'instructional_design':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"></path>
            <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"></path>
          </svg>
        );
      case 'articulate':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon>
          </svg>
        );
      case 'docker':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 14.22V9.3l-8.5-4.95a1 1 0 0 0-1 0L4 9.3v4.92a1 1 0 0 0 .5.87l8.5 4.95a1 1 0 0 0 1 0l8.5-4.95a1 1 0 0 0 .5-.87z" />
            <path d="M12 21v-8.2l-5-2.9" />
            <path d="M12 12.8l5-2.9" />
            <path d="M12 2.25L7 5.15l5 2.9 5-2.9L12 2.25z" />
          </svg>
        );
       case 'google_trends':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M23 6l-9.5 9.5-5-5L1 18" />
            <polyline points="17 6 23 6 23 12" />
          </svg>
        );
      case 'wordpress':
        return (
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2zm5.71 12.48l-3.32 6.64a.5.5 0 0 1-.9 0l-1.94-3.88-1.93 3.88a.5.5 0 0 1-.9 0l-3.32-6.64a.5.5 0 0 1 .45-.73h2.2l1.52 3.28.01.02 1.83-3.75h1.3l1.83 3.75.01-.02 1.52-3.28h2.2a.5.5 0 0 1 .45.73zM9 10.41l-1.33-2.8a.5.5 0 0 1 .45-.73h2.2l-1.32 2.8z" />
          </svg>
        );
      case 'ai_media':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 3v18" />
            <path d="M18.36 6.64a9 9 0 1 1-12.72 0" />
            <path d="m15 9-3-3-3 3" />
            <path d="m9 15 3 3 3-3" />
          </svg>
        );
      case 'prophet':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
            <path d="M7 19.5a8.5 8.5 0 0 0 10 0" />
          </svg>
        );
      case 'ml_prototyping':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M6 3v12" />
            <path d="M18 3v12" />
            <path d="M6 21h12" />
            <path d="M12 18v3" />
            <path d="M8 9H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="M16 9h4a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2h-4" />
          </svg>
        );
      case 'ai_dev_tools':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M10 20l4-16m4 16-4-16" />
            <path d="m19 21-2-2" />
            <path d="m5 21 2-2" />
            <path d="m12 13 2 2" />
            <path d="m12 8-2-2" />
          </svg>
        );
      case 'n8n':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="6" cy="6" r="3"></circle>
            <circle cx="18" cy="6" r="3"></circle>
            <circle cx="6" cy="18" r="3"></circle>
            <circle cx="18" cy="18" r="3"></circle>
            <line x1="6" y1="9" x2="6" y2="15"></line>
            <line x1="18" y1="9" x2="18" y2="15"></line>
            <line x1="9" y1="6" x2="15" y2="6"></line>
            <line x1="9" y1="18" x2="15" y2="18"></line>
          </svg>
        );
      default:
        // Default icon
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
          </svg>
        );
    }
  };

  return <div className={className}>{renderIcon()}</div>;
};

export default SkillIcon;