# Chirag Gohil — Portfolio

A Next.js and React portfolio with SCSS, Lucide icons and locally served DM Sans.

## Local development

Run `npm ci` and `npm run dev`, then open [the home page](http://localhost:3000). Run `npm run lint` and `npm run build` before publishing. The development server uses `.next-dev` so a production build in `.next` can run alongside it.

## Portfolio

Studio is the only layout. The site follows the device theme until a visitor chooses light or dark mode. The toggle saves that choice for future visits. Old design preview links redirect to the homepage, and `/experience` redirects to `/#experience`.

## Structure

`app/page.js` assembles the portfolio sections. Each section has a folder under `components/` with its components and SCSS module. Shared components live in `components/common/`. The theme, base styles and shared layout utilities live in `app/globals.scss`.

## Content

- Edit selected work in `constants/projects.js`, employment history in `constants/experience.js` and skills in `constants/skills.js`.
- Update email, résumé and social URLs in `constants/connectLinks.js`.
- Edit the introduction in `components/Hero/Hero.js`.
- Set `skillStartMonths` in `constants/skills.js` using `YYYY-MM`. The Skills heading shows completed years and updates on the first of each anniversary month (UTC).
- The portrait is `assets/chirag.png`. Next.js serves responsive versions.
- Project illustrations in `components/Work/previews/` use sample graphics. They contain no production data.
- The GitHub and LinkedIn SVGs come from the original Material UI icon package. Its license is in `public/social-icons-license.txt`.
