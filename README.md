# Oliver's Games

200 free browser games and 11 apps, with themes, offline play and saved progress. The default theme uses Oliver's colours: mint `#10DAA4` on dark `#141417`.

## Credits

Oliver's Games is built on [seraph](https://github.com/a456pur/seraph) by [@a456pur](https://github.com/a456pur), and the site keeps that credit on its pages. Seraph is licensed under the GNU GPL v3, so this copy is too: see [LICENSE](LICENSE).

Seraph's own credits still apply:

- [Ruffle](https://ruffle.rs) runs the Flash games.
- Game assets come from [3kh0](https://github.com/3kh0/3kh0-Assets), [selenite](https://github.com/selenite-cc/selenite) and [nate-games](https://github.com/nate-games/nate-games.xyz).
- Theme backgrounds are by lifesaskit (azure, cosmic, ethereal, ghostly, metro, retro).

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

GitHub Pages serves the site from the `main` branch. Every link starts with `/`, so the site must sit at the root of a domain or subdomain. It is served at games.olivernewton.uk (set in `CNAME`), not under a path.
