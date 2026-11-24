import { useEffect } from 'react';

const SITE = 'https://friendlystayhomestay.in';

const setMeta = (attr: 'name' | 'property', key: string, content: string) => {
    let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
    if (!el) {
        el = document.createElement('meta');
        el.setAttribute(attr, key);
        document.head.appendChild(el);
    }
    el.setAttribute('content', content);
};

/**
 * Per-route SEO: title, description, canonical, Open Graph and Twitter tags.
 */
const usePageMeta = (title: string, description: string, path: string) => {
    useEffect(() => {
        const url = `${SITE}${path === '/' ? '/' : path}`;

        document.title = title;
        setMeta('name', 'description', description);
        setMeta('property', 'og:title', title);
        setMeta('property', 'og:description', description);
        setMeta('property', 'og:url', url);
        setMeta('name', 'twitter:title', title);
        setMeta('name', 'twitter:description', description);

        let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement('link');
            canonical.rel = 'canonical';
            document.head.appendChild(canonical);
        }
        canonical.href = url;
    }, [title, description, path]);
};

export default usePageMeta;
