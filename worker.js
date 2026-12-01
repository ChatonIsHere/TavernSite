// townshiptale.dev: the site's own pages are static files in public/, served by Cloudflare without running this.
// Anything else ran here: the guides lived at this address until December 2026, so every other path goes to the
// same place on docs.townshiptale.dev. Old links, the TavernDocs bot and released Heimdall builds keep working.
const DOCS = 'https://docs.townshiptale.dev';

export default {
    fetch(request) {
        const url = new URL(request.url);
        return Response.redirect(DOCS + url.pathname + url.search, 301);
    },
};
