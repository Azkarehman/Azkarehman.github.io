# azkarehman.github.io

Academic homepage of Azka Rehman, built with Next.js as a static export and
deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

## Editing content

| What | Where |
| --- | --- |
| Name, one-paragraph description, role line, email and profile links | `src/content/site.ts` (`profile`) |
| Bibliography (titles exactly as published, authors in published order) | `src/content/site.ts` (`publications`, `underReview`) |
| Research text, featured studies, projects, background, contact | `src/app/page.tsx` |
| Typography, colours and layout | `src/app/globals.css` |
| CV | `public/images/Azka_Rehman_CV.pdf` (keep this file name so existing links keep working); editable source in `cv/cv.html` |
| Figures | `public/figures/` |

In the bibliography, mark yourself with `self: true` and equal-contribution
authors with `equal: true`; the page bolds your name and adds the `*` note.

`public/figures/jaha-2026-figure-5.jpg` is Figure 5 of Rehman, Kim, et al.,
*Journal of the American Heart Association* 2026 (doi:10.1161/JAHA.125.048485),
reproduced unmodified under CC BY-NC-ND 4.0. Do not crop or edit it.

## Updating the CV

Edit `cv/cv.html`, open it in Chrome, and print with **Save as PDF**, paper size
**Letter**, margins **Default**, and **Headers and footers** off. Save the result as
`public/images/Azka_Rehman_CV.pdf`.

## Running locally

```bash
npm ci
npm run dev      # http://localhost:3000
npm run build    # static site in out/
```

The Research Digest pages under `/blog` are still built from `content/posts/`
but are no longer linked from the homepage.
