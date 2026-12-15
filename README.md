# Alzheimer's Caregiver Starter Guide

**Simple guidance for people caring for a loved one with Alzheimer's for the first time.**

This is our AP Psychology innovation project. It's a website plus a printable brochure for first-time Alzheimer's caregivers: pick a situation you're dealing with, get three simple steps, and know when it's time to get more help.

Made by **Abdur, Shaurya, Rohan, Brooklyn, and Christian**.

> Educational information only. This is a student-made prototype, not medical advice, and it hasn't been reviewed by medical professionals. In an emergency, call 911.

## The problem we picked

First-time caregivers usually don't know what to expect. Someone you love asks the same question for the tenth time, or gets confused about where they are, and nobody handed you a manual. That leads to stress, frustration, and sometimes reacting in ways that make things harder for both of you.

Our challenge statement:

> *How might we help first-time Alzheimer's caregivers find clear answers to everyday caregiving questions, even when they cannot access the internet?*

So we made two things:

1. **A website** where you pick a situation and get a short, step-by-step guide.
2. **A brochure (PDF)** with the most important stuff, for when you're offline.

## What's on the site

- **Getting Started:** 5 short lessons (what Alzheimer's is, common behaviors, communicating, setting up the home, and taking care of yourself). One lesson at a time, with a progress bar.
- **Common Situations:** 6 guides (repeated questions, confusion, communicating, routine changes, frustration, caregiver stress). Each one covers what's happening, why, 3 steps, what you could say, and when to get more help.
- **"How much experience do you have?"** New caregivers get the full explanations. Experienced caregivers get a shorter version with quick reminders.
- **Print This Guide:** prints just the guide you're looking at, nothing else.
- **Ask Other Caregivers:** links to ALZConnected, the Alzheimer's Association's free caregiver community. We didn't fake a forum. A real one already exists.
- **The brochure:** download it or print it. It's a tri-fold, so one sheet of paper.
- **The Psychology Behind Our Design:** recognition vs. recall, and chunking. That's the AP Psych part.

## Try it

**Easiest way:** download this repo (green **Code** button, then **Download ZIP**), unzip it, and double-click `index.html`. No installing anything.

**Or on GitHub Pages:**

1. Push this folder to a GitHub repo (or upload the files on github.com).
2. In the repo, go to **Settings → Pages**.
3. Under **Branch**, pick `main` and `/ (root)`, then click **Save**.
4. Wait a minute or two. Your site will be at `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/`.

Everything uses relative paths, so it works no matter what you name the repo.

## Changing stuff

**The words on the site:** almost all of the lesson and guide text lives at the top of `script.js`, in two lists called `LESSONS` and `SITUATIONS`. Edit the text between the quotes and save. The homepage, resources, and about section are plain HTML in `index.html`.

**The colors:** open `style.css`. The very top has the whole color palette:

```css
:root {
  --primary-color: #35451B;     /* dark olive */
  --secondary-color: #A9B89A;   /* sage */
  --background-color: #FFF8EE;  /* warm cream */
  --accent-color: #FFD9B8;      /* soft peach */
  --text-color: #292929;        /* dark charcoal */
  --card-color: #FFFFFF;        /* white */
}
```

Change those and the whole site follows. You can also change `--body-font-size` if you want everything bigger. If you change colors, keep the text dark on light backgrounds so it's still easy to read.

**The brochure:** the PDF is made from `brochure/brochure.html`. To update it:

1. Edit the text in `brochure/brochure.html`.
2. Rebuild the PDF one of two ways:
   - **With Chrome (no setup):** open `brochure/brochure.html` in Chrome, press Ctrl+P (Cmd+P on a Mac), pick **Save as PDF**, set Layout to **Landscape**, Margins to **None**, turn on **Background graphics**, and save it over `brochure/caregiver-guide.pdf`.
   - **With Node:** run `npm install playwright`, then `npx playwright install chromium`, then `node brochure/make-pdf.js`.
3. If you want the picture on the website to match, replace `assets/images/brochure-preview.png` with a screenshot of the new page 1.

The website only uses the finished PDF, so none of that is needed to run the site.

**Printing the brochure:** US Letter, double-sided, landscape, **flip on short edge**. Page 1 is the outside (cover on the right). Lay it with the inside (page 2) facing up, fold the right panel in first, then fold the left panel over it. The cover ends up on top.

## Files

```
alzheimers-caregiver-guide/
├── index.html            the whole site (one page)
├── style.css             how it looks (colors at the top)
├── script.js             the lessons, the guides, and the buttons
├── assets/images/        illustrations and icons (original SVGs made for this project)
├── brochure/
│   ├── caregiver-guide.pdf   the actual brochure
│   ├── brochure.html         the brochure's source
│   └── make-pdf.js           rebuilds the PDF (optional)
└── README.md
```

No frameworks, no backend, no accounts, no tracking, and we don't collect anything. The only thing saved is your "new / experienced" choice, and it stays in your own browser.

## Where the info comes from

We built the guides from trusted sources, mainly the Alzheimer's Association, plus Alzheimers.gov, the CDC, and Cleveland Clinic (for the difference between delirium and dementia). The full list is in the About section on the site. Last reviewed December 2026.

Things we were careful about:

- No medication advice, no doses, no treatment plans.
- We don't say Alzheimer's can be cured (it can't, yet).
- Every guide says when to get more help, including when to call 911.
- Sudden confusion or behavior changes are flagged as something to get checked, not just blamed on Alzheimer's.
- Helpline number (800-272-3900) checked against alz.org.

## Still worth checking by hand

Some things we couldn't fully test on our own:

- Opening the site on a real phone and tablet. We tested phone-sized screens in a browser, which is close but not the same.
- Printing the brochure on a real printer and folding it. Printers and settings vary, so do a test print first.
- The **Print Brochure** button. On GitHub Pages it opens your browser's print window for the PDF. If you opened `index.html` straight from a folder, it opens the PDF in a new tab instead, and you print from there.
- External links. They worked when we checked them, but websites move things around, so click through them once before presenting.
- Having someone with real caregiving or medical experience read it over would make it a lot better.

## License

Made for school. Feel free to learn from it. The illustrations are original, made for this project, so there are no copyright issues.

Peace ✌️\
-Abdur, Shaurya, Rohan, Brooklyn & Christian :]
