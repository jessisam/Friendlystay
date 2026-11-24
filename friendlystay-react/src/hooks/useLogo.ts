import { useEffect, useState } from 'react';
import { API_BASE_URL as API } from '../config/api';

const LOGO_EVENT = 'friendlystay-logo-updated';

export const notifyLogoChanged = () => window.dispatchEvent(new Event(LOGO_EVENT));

export const resolveLogoSrc = (url: string | null | undefined): string =>
    url && /^https?:\/\//.test(url) ? url : url || '';

/**
 * Returns the custom site logo URL (empty string when none set).
 * Re-fetches when any component uploads a new logo.
 */
export const useLogo = () => {
    const [logoUrl, setLogoUrl] = useState('');

    useEffect(() => {
        let active = true;

        const load = () => {
            fetch(`${API}/settings/logo`)
                .then(r => r.json())
                .then(data => {
                    if (active) setLogoUrl(data.logo_url ? new URL(data.logo_url, API.replace(/\/api$/, '')).href : '');
                })
                .catch(() => {});
        };

        load();
        window.addEventListener(LOGO_EVENT, load);
        return () => {
            active = false;
            window.removeEventListener(LOGO_EVENT, load);
        };
    }, []);

    return logoUrl;
};
