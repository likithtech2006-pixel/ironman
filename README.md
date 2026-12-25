# Iron Man · AEGIS

[Play now](https://ironman-play.vercel.app/) · [PV Sai Likith](https://pvsl-3d-portfolio.vercel.app/) · [All games](https://pvsl-3d-portfolio.vercel.app/#game)

Pick a suit and explore the city in Free Flight or take on the invasion campaign. Motion Lab is available from the main menu.

## Run locally

Run `python3 -m http.server 8080 --directory public` from the repository root and open [localhost](http://localhost:8080/). Use a browser with hardware acceleration. Deploy the public directory as a static site.

To rebuild the bundled game and Motion Lab after editing engine/src, run `cd engine && npm ci --ignore-scripts && npm run build` with Node.js 24. The build writes both HTML files to public/assets/aegis.

## Credits

Changes include the portfolio menu, standalone navigation and removal of the suit assembly controls.

[AEGIS](https://github.com/Mnilax/aegis) by [Mnilax](https://x.com/mnilax), © 2026 Mnilax. [Attribution license](public/assets/aegis/LICENSE.txt) · [Game credits and additional licenses](https://ironman-play.vercel.app/assets/sky/credits.html)
