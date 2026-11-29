# Google Search Console setup

This portfolio uses `https://bunli-it.site/` as its canonical URL. Deploy the SEO changes before requesting indexing.

## 1. Add and verify the property

1. Open [Google Search Console](https://search.google.com/search-console/).
2. Select **Add property** and choose **Domain** for `bunli-it.site`. This covers both the apex and `www` hostnames.
3. Copy the DNS TXT record Google provides and add it to the domain's DNS provider.
4. Return to Search Console and select **Verify**. DNS changes can take time to propagate.

If DNS access is unavailable, add `https://bunli-it.site/` as a **URL prefix** property and use one of Google's alternative verification methods. Keep the canonical hostname consistent with the verified URL-prefix property.

## 2. Submit the sitemap

1. In the verified property, open **Sitemaps**.
2. Enter `sitemap.xml` and click **Submit**.
3. Confirm that `https://bunli-it.site/sitemap.xml` reports success.

The production files are:

- `https://bunli-it.site/robots.txt`
- `https://bunli-it.site/sitemap.xml`

## 3. Request indexing and validate

1. Use **URL inspection** for `https://bunli-it.site/`.
2. Choose **Test live URL**, verify Google can fetch the page, then select **Request indexing**.
3. In the test details, confirm the canonical is `https://bunli-it.site/` and that the page is allowed to be indexed.
4. After Google has processed the request, monitor **Page indexing**, **Performance**, and the Queries report for `Sem Bunly`.

## Deployment checklist

- Confirm `https://bunli-it.site/`, `/robots.txt`, and `/sitemap.xml` return HTTP 200 after each deployment.
- Configure a permanent redirect from the non-canonical hostname to `https://bunli-it.site/` in the domain/DNS or Vercel domain settings. A canonical tag helps Google, but a redirect removes duplicate-host ambiguity for all visitors and crawlers.
- Do not block Googlebot in `robots.txt` or add `noindex` to the homepage.
- Re-submit the sitemap only when URLs change; Google will re-crawl it automatically.
