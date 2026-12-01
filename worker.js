// townshiptale.dev: the site's own pages are static files in public/. Everything else goes somewhere else:
// - www.townshiptale.dev goes to the same path without the www.
// - The guides lived at this address until December 2026, so any path the site doesn't have goes to the same place
//   on docs.townshiptale.dev. Old links, the TavernDocs bot and released Heimdall builds keep working.
const SITE = 'https://townshiptale.dev';
const DOCS = 'https://docs.townshiptale.dev';

export default {
    async fetch(request, env) {
        const url = new URL(request.url);
        if (url.hostname.startsWith('www.')) return Response.redirect(SITE + url.pathname + url.search, 301);
        const page = await env.ASSETS.fetch(request);
        if (page.status !== 404) return page;
        return Response.redirect(DOCS + url.pathname + url.search, 301);
    },
};
