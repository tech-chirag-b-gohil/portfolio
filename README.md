# Chirag Gohil — Portfolio

A Next.js and React portfolio with SCSS, Lucide icons and locally served DM Sans.

## Local development

Run `npm ci` and `npm run dev`, then open [the home page](http://localhost:3000). Run `npm run lint` and `npm run build` before publishing. The development server uses `.next-dev` so a production build in `.next` can run alongside it.

## Design review

[Compare the designs](http://localhost:3000/designs) using the switcher at the bottom of the page. Each design remembers its own theme preference.

- **Studio** leads with a portrait and five project write-ups. This is the default at `/`.
- **Editorial** highlights the impact of the work using three career metrics.
- **Terminal** presents the engineering stack as a TypeScript profile.

The comparison pages use `noindex`. The home page has no design switcher. Older links to `/experience` redirect to the home page’s Experience section at `/#experience`.

## Content

- Edit projects, employment history and skills in `constants/portfolio.js`.
- Update email, résumé and social URLs in `constants/connectLinks.js`.
- Edit the introductions and skills tenure in `components/Portfolio.js`.
- The portrait is `assets/chirag.png`. Next.js serves responsive versions.
- Project illustrations in `components/Work.js` use sample graphics. They contain no production data.
- The GitHub and LinkedIn SVGs come from the original Material UI icon package. Its license is in `public/social-icons-license.txt`.
