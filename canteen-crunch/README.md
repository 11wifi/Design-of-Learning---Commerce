# Canteen Crunch - AS 92028 Commerce Mission

`Canteen Crunch` is a separate static lesson web app for NCEA Level 1 Commerce AS 92028 practice. It focuses on one financial decision:

> A fictional school canteen has an $8,000 improvement fund. Which option should it choose to reduce the lunch rush?

The topic was chosen because it turns AS 92028 evidence into a concrete, interactive decision:

- money evidence from a simple financial tool
- a clear organisational decision
- stakeholder perspectives
- positive and negative consequences
- a specific response strategy

This is a teaching and learning tool, not a formal assessment event.

## Design Direction

The visual direction is inspired by field manuals, classroom sketchbooks, and learning apps that show rather than over-explain. It does not copy Duolingo branding, mascots, templates, or assets.

Key design choices:

- no right-side notebook
- a clear home screen, accessible by clicking the title bar
- varied activity types instead of repeated fill-in blanks
- a full-screen Evidence Pack only when students want to review or copy evidence
- original hand-drawn raster artwork in `assets/`
- short feedback loops and unlocked progress
- a clear hint button on every activity screen
- a `Check my work` button on each activity, inspired by practice-site feedback loops such as MRU Practice
- a final answer that practises the same broad response shape students see in Commerce exemplars: use data/model evidence, make a decision, compare options, explain impacts, and discuss consequences

## Files

- `index.html` - static app shell
- `styles.css` - responsive visual design and accessibility modes
- `script.js` - lesson data, interactions, local progress, generated evidence
- `assets/` - original generated hand-drawn artwork

## Run Locally

Open this file directly in a browser:

```text
canteen-crunch/index.html
```

Or run a simple local server from the repository root:

```bash
python3 -m http.server 8080
```

Then visit:

```text
http://localhost:8080/canteen-crunch/
```

## Deploy On GitHub Pages

If this folder is committed and pushed to the existing repository, GitHub Pages can serve it at:

```text
https://11wifi.github.io/Design-of-Learning---Commerce/canteen-crunch/
```

If the page does not update immediately, hard refresh the browser or add a cache-buster such as `?v=2`.

## Edit The Lesson

Most teacher-editable content is at the top of `script.js`:

- `SCENARIO` - title, hook, need sentence, values/pūtake sentence
- `HOTSPOTS` - pressure points students identify
- `OPTIONS` - all project costs, financial data, stakeholders, consequences, and responses
- `STEPS` - learning path labels

When editing dollar values, update the option fields in `OPTIONS`. The app calculates:

- money left from the $8,000 fund
- estimated gross profit
- estimated net first-year benefit
- payback days

## Privacy

This app has:

- no backend
- no login
- no analytics
- no trackers
- no student personal data collection

Progress and draft evidence remain in the browser only through `localStorage`.

## Accessibility

Included:

- keyboard-accessible buttons
- visible focus states
- large text mode
- high contrast mode
- reduced motion toggle
- responsive layout for projector, laptop, Chromebook, iPad, and phone
- print support for the final answer

## Classroom Use

Suggested flow for a 50-60 minute lesson:

1. Home and Problem - 8 minutes
2. Money evidence - 12 minutes
3. Choose one option - 10 minutes
4. People affected - 10 minutes
5. Effects and risks - 8 minutes
6. Response plan and practice answer - 12 minutes

Teacher prompt:

> Which money number makes your decision reasonable, and who might still be affected negatively?

## Exemplar Link

The app does not copy exemplar answers. It uses the same learning direction students need before a paper-style task: read the model, use dollar evidence, make a justified decision, compare alternatives, discuss stakeholder impacts, and explain possible consequences.
