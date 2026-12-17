# Oliver's Games

200 free browser games and 11 apps, with themes, offline play and saved progress. The default theme uses Oliver's colours: mint `#10DAA4` on dark `#141417`.

## Credits

Oliver's Games is built on [seraph](https://github.com/a456pur/seraph) by [@a456pur](https://github.com/a456pur), and the site keeps that credit on its pages. Seraph is licensed under the GNU GPL v3, so this copy is too: see [LICENSE](LICENSE).

Seraph's own credits still apply:

- [Ruffle](https://ruffle.rs) runs the Flash games.
- Game assets come from [3kh0](https://github.com/3kh0/3kh0-Assets), [selenite](https://github.com/selenite-cc/selenite) and [nate-games](https://github.com/nate-games/nate-games.xyz).
- Theme backgrounds are by lifesaskit (azure, cosmic, ethereal, ghostly, metro, retro).

## Games or movies

The front page (`index.html`) asks "games or movies?". **Games** goes to the games home page, `home.html`. **Movies** goes to `/movies/`, which shows one website through a web proxy.

To change the movie site, edit the settings at the top of `movies/index.html`:

- `MOVIE_SITE` is the website it shows, for example `"https://www.youtube.com"`. Leave it empty and the page says no site is set yet.
- `PROXY_SERVER` is the Wisp server that fetches the site. It's Mercury Workshop's free public server, `wss://wisp.mercurywork.shop/`.

GitHub Pages only serves files, so the proxy runs in the visitor's browser with [Scramjet](https://github.com/MercuryWorkshop/scramjet), and the Wisp server does the fetching. Netflix won't play through it: Netflix blocks proxies, and its videos are copy-protected. The proxy's own service worker covers only `/movies/`, so the offline worker still handles the rest of the site. The proxy files are in `movies/lib/` (AGPL v3; see the README there).

## How this copy differs from seraph

- **Rebranded:** the name, the gamepad icon, and a default theme in Oliver's colours.
- **Fits GitHub Pages:** seraph is 7.7 GB, and Pages publishes up to 1 GB. This copy keeps 200 of the most popular games that fit.
- **Removed:**
  - the console ROM games and the emulator apps (v86, webretro, EmulatorJS)
  - the Super Mario 64 and Minecraft ports
  - the "misinformation" theme (73 MB)
  - seraph's Google Analytics tag and Discord links
- **Mobile version:** it lives at `/mobile/`.

## Hosting

GitHub Pages serves the site from the `main` branch. Every link starts with `/`, so the site must sit at the root of a domain or subdomain. It is served at games.olivernewton.link, as set in `CNAME`.
