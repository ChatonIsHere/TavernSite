# townshiptale.dev

The front page for The Modding Tavern: what happened to A Township Tale, and where to go next.

- `public/` is the site: one page and its stylesheet, no build step.
- `worker.js` sends every other path to the same place on `docs.townshiptale.dev`, where the guides moved in
  December 2026. Old links, the TavernDocs bot and released Heimdall builds rely on it, so keep it.

The other addresses:

| Address | What |
|---|---|
| `docs.townshiptale.dev` | The guides ([TavernDocs](https://github.com/ChatonIsHere/TavernDocs)) |
| `mods.townshiptale.dev` | The mod site |
| `strapi.townshiptale.dev` | Kept free: the game reads its main-menu inbox from there |

## Deploy

```
npx wrangler deploy
```

It goes to whichever Cloudflare account `wrangler login` signed in to, which has to be the one holding the
`townshiptale.dev` zone.

To look at it locally: `npx wrangler dev`, then open http://localhost:8787.
