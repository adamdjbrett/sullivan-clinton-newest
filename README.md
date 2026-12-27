# Sullivan Clinton Campaign

[![Deploy to xmit](https://github.com/adamdjbrett/sullivan-clinton-newest/actions/workflows/xmit-deploy.yml/badge.svg)](https://github.com/adamdjbrett/sullivan-clinton-newest/actions/workflows/xmit-deploy.yml)

## Build this site

Needs Node 24.

```sh
npm ci
npm run dev     # http://localhost:8080
npm run build   # _site, with the Pagefind index
npm test        # every published URL still exists, no broken links, no stray backslashes
```

- `_data/`: site settings, navigation, authors, and the facts shared by the four Then and Now sites (`project.yml`)
- `src/_posts`, `src/_pages`: the writing. Dates are New York time.
- `src/static`: copied to the site root as is (images, media, Flash, `xmit.toml`)
- `src/feeds`: feeds, sitemap, `humans.txt`, `credits.txt`, `robots.txt`, metadata files
- `src/_sass`: Minimal Mistakes, compiled and inlined in each page
- `scripts/urls.txt`: every URL that must keep working. Add to it, never remove.

To retire a URL, add `redirect_from: /old-url/` to the page that replaces it. Embed Flash with
`{% include flash src="/mapset/shell.swf" width="800" height="600" %}`; Ruffle loads when a reader presses play.

The deploy workflow needs the `XMIT_KEY` secret. With `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ZONE_ID` it also purges the Cloudflare cache.

## Notes
  - Gallery thumbnail should be 222x133

## To Do
  - remove products
  - remove donations

## done
- remove
    - gem "minimal-mistakes-jekyll" before commit
- fix author sidebars
      - show on posts
      - multi-author
- update humans
- update credits      
- pagination
- move /texts/
- texts categories
- fix Videos
  - longredux
  - introOG
- sidebar navigation  
- videos on YouTube
- Gallery
  - update gallery to include new recovered images images
  - add albums as categories
  - add descriptions
  - add proseminar
  - add GANONDAGAN! 	
  - THE 225th ANNIVERSARY EVENTS 	
  -  A GOOD DAY TO LIVE! 	
  - gallery index page add feature rows
  - update navigation.yml to include new categories.
  - find 107 - duplicate
- add all sites to footer
- fonts
- colors
- link checking

## Theme

The look is [Minimal Mistakes](https://github.com/mmistakes/minimal-mistakes) by Michael Rose, MIT licensed; see [LICENSE](src/static/LICENSE).
