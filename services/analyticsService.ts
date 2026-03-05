import { Profile } from '../types';
import { GOOGLE_SCRIPT_URL } from '../constants';

// Store profile in a closure so we don't have to pass it every time.
let currentProfile: Profile | null = null;

export const setAnalyticsProfile = (profile: Profile | null) => {
    currentProfile = profile;
};

export type EventType = 
    | 'SESSION_START'
    | 'SESSION_END'
    | 'PAGE_VIEW'
    | 'VIEW_ITEM'
    | 'ADD_TO_LIST'
    | 'REMOVE_FROM_LIST'
    | 'SUBMIT_CONTACT_FORM'
    | 'CLICK_SOCIAL'
    | 'GENERATE_IMAGE'
    | 'START_NARRATION'
    | 'START_GUIDED_TOUR'
    | 'DIRECTORS_CUT_INTERVIEW'
    | 'SCROLL_DEPTH'
    | 'SESSION_DURATION';

interface EventData {
    [key: string]: any;
}

export const logEvent = (eventType: EventType, data: EventData = {}) => {
    // Avoid logging during development if a flag is set, or for certain profiles
    // For now, we log everything.
    
    const payload = {
        timestamp: new Date().toISOString(),
        profileName: currentProfile?.name || 'Unknown',
        profileType: currentProfile?.isCustom ? 'Custom' : (currentProfile?.name || 'Guest'),
        eventType,
        ...data
    };

    const bodyForScript = {
        action: 'logEvent',
        ...payload
    };
    
    // Standardize on fetch with keepalive, as sendBeacon might have issues with the GAS endpoint.
    // This aligns with the known-good implementation in the contact form.
    try {
        fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: JSON.stringify(bodyForScript),
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            keepalive: true,
            mode: 'no-cors',
        });
    } catch (error) {
        // Silently fail. Analytics should not break the user experience.
        console.warn('Analytics event failed to send:', error);
    }
};
