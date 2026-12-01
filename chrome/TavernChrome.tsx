// The bar and footer every Modding Tavern site shares, as React components. The master copy is in
// ChatonIsHere/TavernSite (chrome/TavernChrome.tsx, and the same markup in public/index.html); TavernDocs
// (src/components/TavernChrome.tsx) and TavernModsServer (web/src/components/tavern-chrome.tsx) keep identical
// copies, styled by chrome.css. Change them all together.

export type TavernSite = 'home' | 'docs' | 'mods';

const HOME = 'https://townshiptale.dev/';
const DOCS = 'https://docs.townshiptale.dev';
const MODS = 'https://mods.townshiptale.dev';
const DISCORD = 'https://discord.gg/jNQUUDAYSj';
const GITHUB = 'https://github.com/ModdingTavern';

// `logo` is the site's own copy of the Modding Tavern scroll icon.
export function TavernBar({current, logo}: {current: TavernSite; logo: string}) {
    const here = (site: TavernSite) => (site === current ? ('page' as const) : undefined);
    return (
        <header className="tm-bar">
            <div className="tm-bar__inner">
                <a className="tm-brand" href={HOME} aria-current={here('home')}>
                    <img src={logo} alt="" width={32} height={32} />
                    <span>The Modding Tavern</span>
                </a>
                <nav aria-label="Modding Tavern sites">
                    <ul className="tm-links">
                        <li><a href={`${MODS}/`} aria-current={here('mods')}>Mods</a></li>
                        <li><a href={`${DOCS}/`} aria-current={here('docs')}>Documentation</a></li>
                        <li className="tm-push"><a href={DISCORD}>Discord</a></li>
                        <li><a href={GITHUB}>GitHub</a></li>
                    </ul>
                </nav>
            </div>
        </header>
    );
}

export function TavernFooter() {
    return (
        <footer className="tm-footer">
            <div className="tm-footer__inner">
                <div className="tm-footer__cols">
                    <section>
                        <h2>Mods</h2>
                        <ul>
                            <li><a href={`${MODS}/`}>Browse mods</a></li>
                            <li><a href={`${MODS}/#modlist`}>Server modlist</a></li>
                            <li><a href={`${MODS}/#my-mods`}>Add your mod</a></li>
                        </ul>
                    </section>
                    <section>
                        <h2>Documentation</h2>
                        <ul>
                            <li><a href={`${DOCS}/play/welcome`}>Play</a></li>
                            <li><a href={`${DOCS}/host/before-you-host`}>Host a server</a></li>
                            <li><a href={`${DOCS}/mod/welcome`}>Make mods</a></li>
                            <li><a href={`${DOCS}/mod/tavernlib-api/overview`}>TavernLib API</a></li>
                            <li><a href={`${DOCS}/mod/game-api/overview`}>Game API</a></li>
                            <li><a href={`${DOCS}/help/getting-help`}>Help</a></li>
                        </ul>
                    </section>
                    <section>
                        <h2>Projects</h2>
                        <ul>
                            <li><a href="https://github.com/ModdingTavern/TavernLauncher">TavernLauncher</a></li>
                            <li><a href="https://github.com/ModdingTavern/TavernLib">TavernLib</a></li>
                            <li><a href="https://github.com/ChatonIsHere/a-township-container">a-township-container</a></li>
                        </ul>
                    </section>
                    <section>
                        <h2>Community</h2>
                        <ul>
                            <li><a href={DISCORD}>Discord</a></li>
                            <li><a href={`${DOCS}/help/discord-bot`}>Discord bot</a></li>
                            <li><a href={GITHUB}>GitHub</a></li>
                        </ul>
                    </section>
                </div>
                <p className="tm-footer__legal">
                    The Modding Tavern is a fan project, not made by or affiliated with Alta.
                    {' '}Privacy: <a href={`${DOCS}/help/privacy`}>documentation and Discord bot</a>, <a href={`${MODS}/privacy`}>mod site</a>.
                    {' '}Icon: <a href="https://www.flaticon.com/free-icons/scroll">Scroll icons created by Magnific - Flaticon</a>.
                </p>
            </div>
        </footer>
    );
}
