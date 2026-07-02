# Budget Battle — Which project wins?

Static lesson web app for a New Zealand Year 11 Commerce class practising evidence skills for NCEA Level 1 Commerce AS 92028.

This is a teaching and learning tool, not the formal assessment event.

The current design is an interactive learning mission rather than a worksheet. Students build evidence through short click-to-build tasks, save polished snippets to a notebook, and assemble a final answer from the evidence they created.

## Files

- `index.html` — app shell
- `styles.css` — visual design, responsive layout, accessibility modes, print styles
- `script.js` — project data, lesson path, validation, feedback, local progress, notebook
- `README.md` — setup and deployment notes

## Run locally

Open `index.html` directly in a browser.

No backend, build step, login, analytics, or internet connection is required.

Student progress and notebook notes are saved only in the browser using `localStorage`.

## Teacher editing

Most editable lesson content is near the top of `script.js`.

Useful sections:

- `FUND_AMOUNT` — the $25,000 fund amount
- `PROJECTS` — project names, costs, stakeholder reactions, consequences, response actions, and pūtake links
- `PRIORITIES` — Mission Brief choices
- `VALUES` — Pūtake Check value cards
- `NEED_CHIPS` — click-to-build reason chips for the need / issue / opportunity task
- `MODEL_ANSWERS` — weak vs strong examples shown to students
- `NOTE_GROUPS` — notebook grouping for saved evidence
- `LESSON_SEQUENCE` — suggested two-lesson structure in Teacher Mode
- `TEACHER_NOTES` — Teacher Mode notes, timing, misconceptions, and AS 92028 links
- `VAGUE_PHRASES` — phrases flagged by the response strategy detector

After editing, open `index.html` again and test the path from the landing screen to the exit ticket.

## Learning design

The learning scaffold remains:

WHO → WHY → DOLLAR VALUE → CONSEQUENCE → RESPONSE ACTION

The redesigned flow reduces unnecessary typing. Major evidence tasks now use:

- clickable evidence chips
- dropdowns for controlled choices
- live sentence previews
- optional edit fields
- weak vs strong model answers
- specific feedback and micro-checkpoints

Guided mode is the default. It shows more chips, more examples, and more sentence framing.

Independent mode keeps the same tasks but hides some support behind expandable sections so students can write more of the evidence themselves.

Teacher Mode shows the assessment boundary, timing, common misconceptions, AS 92028 links, and a suggested two-lesson split.

Suggested split:

- Lesson 1: Mission brief, need / issue / opportunity, project options, budget evidence, financial tool, initial decision
- Lesson 2: stakeholder perspectives, consequences, trade-offs, response actions, final answer

The lesson can still run as one longer 60-minute session if needed.

## Visual direction

The cover and UI use a classroom mission-board style:

- notebook and paper textures
- sticky-note evidence cards
- sketchy borders and doodle marks
- warm cream, yellow, mint, coral, sky, and lavender accents
- original code-native SVG/CSS illustration

No external branding, mascot, template, tracker, or proprietary classroom asset is used.

## Deploy to Netlify

1. Go to Netlify and choose **Add new site**.
2. Drag this folder into the deploy area, or connect a Git repository containing these files.
3. Use no build command.
4. Use `/` as the publish directory if uploading the folder directly.
5. Open the deployed link and test on a school Chromebook.

## Deploy to Vercel

1. Create a new Vercel project from the Git repository.
2. Framework preset: **Other**.
3. Build command: leave blank.
4. Output directory: leave blank or use the project root.
5. Deploy, then test the public URL.

## Deploy to GitHub Pages

1. Put these files in a GitHub repository.
2. Open **Settings → Pages**.
3. Choose the branch and root folder.
4. Save and wait for the Pages URL to publish.
5. Open the URL and test the full learning path.

## Add to Google Classroom

1. Copy the deployed site URL.
2. In Google Classroom, create a Material or Assignment.
3. Add the URL as a link.
4. Tell students that the final button is a placeholder and does not submit work automatically.
5. If you need collected responses, ask students to copy the exit ticket into a Google Form, Google Doc, or Classroom assignment.

## School Wi-Fi and student account testing

Before using the lesson with a class:

1. Test the link on teacher laptop, projector, Chromebook, iPad, and phone if available.
2. Test using a student account on school Wi-Fi.
3. Check that local browser storage is not blocked.
4. Check that copy and print actions work in the student browser.
5. If the site is blocked, ask IT to allowlist the deployed domain, such as the Netlify, Vercel, or GitHub Pages URL.

## Privacy

This app does not collect student personal data. Student notes remain in the browser only.

There is no server, login, analytics, third-party tracker, or external submission.

## Accessibility

The app includes:

- large text mode
- high contrast mode
- projector mode
- reduced motion mode
- keyboard accessible buttons and controls
- visible focus states
- non-colour-only status indicators
- responsive layout for projector, laptop, Chromebook, iPad, and phone
- print-friendly notebook and exit ticket views

## AS 92028 learning alignment

Evidence readiness is framed as practice only:

- Achieved-ready: options, decision, need / issue / opportunity, financial tool data, pūtake / values
- Merit-ready: stakeholder perspectives and possible consequences
- Excellence-ready: trade-offs, prioritised perspectives, less considered perspectives, and specific response strategies

Pūtake is included as required supporting evidence, but it does not directly contribute to Achieved, Merit, or Excellence.

The final answer is assembled from the student notebook and can be edited before copying. It should include the chosen project, need / issue / opportunity, dollar values, stakeholder perspective, possible consequence, trade-off, and response action.
