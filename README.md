# Hypothesis Testing Lab

A statistics study website designed to help learners understand and practice the hypothesis-testing process.

## Pages
- `index.html` — Homepage, navigation, study tools, and the assignment's “Did it work?” reflection area.
- `learn.html` — Five-step hypothesis-testing guide, Type I/II errors, p-value interpretation, and supplementary video resources.
- `simulator.html` — Interactive standard-normal (z) decision-rule visualization.
- `practice.html` — Multiple-choice practice with immediate explanations.
- `styles.css` — Shared responsive navy-and-teal design.
- `script.js` — Navigation, simulator, and practice interactions.

## Run locally
Open `index.html` in a web browser. No build process or package installation is required.

## Deploy with Cloudflare Pages
1. Push this repository to GitHub.
2. In Cloudflare, open **Workers & Pages** and choose **Create application** → **Pages** → **Connect to Git**.
3. Select this repository.
4. For a static HTML site, leave the build command blank and set the output directory to `/` (or `.` if the interface requests a relative directory).
5. Deploy and test the resulting `.pages.dev` address.

## Course alignment and accuracy notes
The initial guide and quiz were drafted from the supplied course materials:
- Chapter 7: one-sample hypothesis tests, test direction, z and t tests, Type I and Type II errors.
- Chapter 8: the five-step procedure, significance level, critical values, p-values, independent and dependent two-sample tests.
- Final formula sheet: one-sample z and t, one-proportion z, two-sample means, and pooled variance.

The Learn page also includes supplementary videos on Type I/II errors, test direction, test statistics, p-values, proportions, and two-sample means. Some videos may cover material beyond the exact question being studied, so compare them with the assigned chapters.

The simulator intentionally uses a standard-normal z curve to demonstrate rejection regions and p-value decisions. It is an instructional visualization, not an automatic test-selection calculator. A student should still select the appropriate test from the conditions and formulas taught in class.

**Before submitting:** compare every practice question and explanation with the instructor's materials, test the site yourself, have a classmate test it, and make at least one change based on that feedback. Complete the “Did it work?” reflection with your own experience. Do not invent tester feedback or claim a change that was not made.
