import { Profile } from '../types';

const CUSTOM_PROFILES_KEY = 'portfolio-custom-profiles';

export const getCustomProfiles = (): Profile[] => {
    try {
        const storedProfiles = localStorage.getItem(CUSTOM_PROFILES_KEY);
        if (storedProfiles) {
            const profiles = JSON.parse(storedProfiles);
            // Basic validation to ensure we're loading valid profile objects
            if (Array.isArray(profiles)) {
                return profiles.filter(p => p.name && p.avatarUrl && p.isCustom);
            }
        }
    } catch (error) {
        console.error("Failed to load custom profiles from local storage:", error);
    }
    return [];
};

export const saveCustomProfiles = (profiles: Profile[]): void => {
    try {
        // Ensure we only save profiles that are marked as custom
        const customProfiles = profiles.filter(p => p.isCustom);
        localStorage.setItem(CUSTOM_PROFILES_KEY, JSON.stringify(customProfiles));
    } catch (error) {
        console.error("Failed to save custom profiles to local storage:", error);
    }
};
