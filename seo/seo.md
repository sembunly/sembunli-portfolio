# SEO Setup

Canonical URL: `https://www.sembunly.site/`

## Migration behavior

- `src/config/site.ts` defines the canonical origin, existing page title, and existing description used by metadata and structured data.
- Canonical, Open Graph, Twitter image URLs, Person, WebSite, ProfilePage, sitemap, and robots metadata use the canonical origin.
- All existing keywords are retained, with `Sembunly Developer` and lowercase `sembunly` added. Person and WebSite alternate names connect `Sem Bunly`, `Sembunly`, `sembunly`, and `Sembunly Developer` without changing visible content.
- `trailingSlash: true` keeps the generated homepage canonical and Open Graph URL exactly `https://www.sembunly.site/`, matching the sitemap and structured data. `skipTrailingSlashRedirect: true` preserves incoming paths and avoids automatic slash redirects before the explicit domain redirects.
- The only public page route is `/`. Existing section anchors, assets, social profiles, titles, descriptions, and UI are preserved. Do not add section fragments or nonexistent pages to the sitemap.
- `vercel.json` defines explicit HTTP **301** redirects for both legacy portfolio hosts and the new non-www host. `next.config.ts` reuses those rules for `next start` and other Next.js hosts. Paths and query strings pass through to the equivalent URL; unknown paths continue to return 404 on the destination.

## Hosting and DNS

1. Deploy this revision with `www.sembunly.site` assigned to the portfolio project and serving HTTPS.
2. Keep `bunli-it.site`, `www.bunli-it.site`, and `sembunly.site` assigned to the same deployment, with working DNS and TLS. The code cannot redirect a hostname that does not reach the hosting provider.
3. Remove conflicting provider-level redirects, especially redirects from www to the new apex or from the legacy www host to the legacy apex. Each alias should go directly to `https://www.sembunly.site/` with the original path and query string. If a separate provider redirect is necessary, configure its status as 301 and preserve both.
4. Keep the old domain registered and its redirects active for at least one year, preferably longer. Do not block crawling of the old URLs; crawlers need to see the redirects.

These repository changes do not configure DNS, attach hosting domains, deploy the site, or change Search Console settings.

The stored demo URLs also use `solar.sembunly.site` and `news.sembunly.site`, and the commented documentation button uses `docs.sembunly.site`. These sections/buttons are not currently rendered. Configure each subdomain on its own application's hosting before enabling them; they are separate apps and must not be redirected to the portfolio homepage. Their new subdomains did not resolve during the migration check. Any redirects from their legacy subdomains belong on those applications' hosts.

## Google Search Console

1. Keep the old property's verification, and add `sembunly.site` as a **Domain** property. Verify it using Google's DNS TXT record; use the actual token from Search Console.
2. After deployment and redirect verification, use **Change of Address** in the old property's settings to select the new property. Follow Search Console's checks for the exact source and destination properties.
3. Submit `https://www.sembunly.site/sitemap.xml` in the new property.
4. Inspect `https://www.sembunly.site/`, test the live URL, and request indexing. Confirm Google's selected canonical eventually matches the declared canonical.
5. Monitor indexing, crawl errors, impressions, and clicks on both properties. Track the queries `Sem Bunly`, `Sembunly`, and `Sembunly Developer`. Update external profile links to the canonical URL where you control them.

Google may temporarily fluctuate rankings while recrawling the move. Metadata and structured data clarify identity; they do not guarantee indexing, a particular site name, or rankings. Google does not use the keywords meta tag for web ranking, so existing keywords are preserved for continuity rather than treated as the primary optimization.

## Production checks

- `https://www.sembunly.site/`
- `https://www.sembunly.site/robots.txt`
- `https://www.sembunly.site/sitemap.xml`
- `https://www.sembunly.site/manifest.webmanifest`
- `https://www.sembunly.site/profile.jpg`

Confirm each URL returns HTTP 200. Check the server-rendered homepage source for exactly one canonical URL, index/follow directives, absolute Open Graph and Twitter image URLs, and valid JSON-LD using the canonical host. Confirm the sitemap contains only the existing homepage URL and robots.txt advertises the new sitemap.

Check each alias without following redirects, then follow it to verify the destination:

```bash
curl -I 'https://bunli-it.site/?utm_source=migration'
curl -I 'https://www.bunli-it.site/robots.txt?migration=1'
curl -I 'https://sembunly.site/sitemap.xml'
curl -IL 'https://bunli-it.site/?utm_source=migration'
```

Expect 301 with `Location` on `https://www.sembunly.site`, retaining the path and query string. Test both HTTP and HTTPS at the hosting layer. Existing fragment links such as `/#projects` must still reach the same section. Keep nonexistent URLs as 404s instead of redirecting them to the homepage.

Run `npm run typecheck`, `npm run lint`, and `npm run build` before release. To test host redirects locally, run `npm run start -- --port 3000` and send requests to localhost with `Host: bunli-it.site`, `Host: www.bunli-it.site`, or `Host: sembunly.site`.

## References

- [Google: site moves with URL changes](https://developers.google.com/search/docs/crawling-indexing/site-move-with-url-changes)
- [Google: site names and WebSite structured data](https://developers.google.com/search/docs/appearance/site-names)
- [Google: keywords meta tag](https://developers.google.com/search/blog/2009/09/google-does-not-use-keywords-meta-tag)
- [Vercel: redirect configuration and explicit status codes](https://vercel.com/docs/project-configuration/vercel-json#redirects)
