# Tesfamichael Adugna · Portfolio

A React portfolio with professional experience, skills, education, a blog, and a LinkedIn contact link.

Use Node.js 22.12 or later.

```sh
npm ci
npm start
npm test
npm run build
```

The development server defaults to http://localhost:3000. The production build is written to `build/`. Configure the static host to serve `index.html` for client-side routes such as `/experience`.

## Visitor analytics

Create a Google Analytics 4 web stream for the portfolio. In the stream's
Enhanced Measurement settings, enable Page views and page changes based on
browser history events so React Router navigation is counted.

Set `VITE_GA_MEASUREMENT_ID` to the stream's `G-…` ID in
`.env.production.local` or in the production build environment, then run
`npm run build`. The Google tag loads only in production builds with a valid
measurement ID. Verify collection in Realtime and confirm page changes in
DebugView.

After uploading the assets, publish all HTML entry points before invalidating
CloudFront. The postbuild script creates extensionless copies for direct visits.
Set their content type explicitly on S3.

```sh
for asset in manifest.json favicon.ico apple-touch-icon.png logo192.png logo512.png; do
    aws s3 cp "build/$asset" "s3://$BUCKET/$asset" --cache-control 'no-cache,max-age=0,must-revalidate'
done
for page in index.html about experience skills certifications education blog body mind spirit; do
    aws s3 cp "build/$page" "s3://$BUCKET/$page" --content-type text/html --cache-control 'no-cache,max-age=0,must-revalidate'
done
```
