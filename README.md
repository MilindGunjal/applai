# Applai

**A job application app that's actually fun to use.** It has a basketball game built in. Find a job, tailor a resume and cover letter to it, take the shot, and track what happens next.

**[Try the demo](https://milindgunjal.github.io/applai/)**. The demo uses a made-up person, made-up companies and made-up jobs.

## Watch the video

[![Watch the Applai video](screenshots/video.jpg)](https://milindgunjal.github.io/applai/Applai_Video.mp4)

What Applai does and how to set it up, in 2 minutes 26 seconds, with captions. The voice is computer-generated.

![The court on a laptop](screenshots/laptop-shot.png)

| Court | Listings | Tailored resume | Tracker |
|---|---|---|---|
| ![Court](screenshots/phone-court.png) | ![Listings](screenshots/phone-listings.png) | ![Resume](screenshots/phone-resume.png) | ![Tracker](screenshots/phone-tracker.png) |

## What it does

- **Listings:** jobs matched to your skills, as a list or as swipe cards (swipe the last card up to search for more), with search buttons for the big job sites. The same job from several sites becomes one listing, so you apply only once.
- **Your roles and regions:** choose what you want to see in Profile, and add your own roles and countries with the + button.
- **Tailored resume and cover letter:** built only from your own facts, and saved as PDF. Missing skills are shown, never added.
- **Court:** pull back and shoot an approved resume into the hoop. The flight path gets harder to read as the company gets bigger.
- **Tracker:** every status with dates, a pie chart, and Excel and PDF downloads.
- **Daily email check:** at a time you choose, such as around 5 PM, Claude reads Gmail, updates the Tracker from replies, and adds jobs from LinkedIn, Indeed and other alert emails to Listings.
- **Network and Interviews:** events, people to contact, email templates, interview questions and prep notes.
- **Chrome extension:** fills in application forms and adds jobs you find.
- **You stay in charge:** Applai never submits an application or sends an email.

[Applai_Features.pdf](Applai_Features.pdf) explains every feature.

## Try this in the demo

1. Open **Listings** and tap **Tailor my resume**.
2. Tap **Approve and take the shot**, then pull the ball down and let go.
3. On a computer, a made-up application page opens. Then look at the **Tracker**.

What you change stays in your browser. **Start over** clears it.

The demo runs without Claude, so these parts are missing: rewriting with Claude, web search for jobs and events, suggested answers, Gmail drafts and the daily email check.

## Get your own

The full version runs as a private page in your own Claude account.

1. Download [Applai_Starter.zip](Applai_Starter.zip) and [Setup_Guide.pdf](Setup_Guide.pdf).
2. Attach the zip and your resume to a new Claude chat.
3. Claude asks you questions, then builds it with your details.

Please do not put your real details in a public copy of this repository. Anyone could read them.

## How it is made

One HTML page in plain JavaScript, with no framework and no build step. Personal details live in a separate `config.js`. In Claude, data is saved in the page's own database. In this demo, it is saved in your browser. PDFs use [jsPDF](https://github.com/parallax/jsPDF) and spreadsheets use [ExcelJS](https://github.com/exceljs/exceljs).

I designed it and built it together with [Claude](https://claude.ai).

| File | What it is |
|---|---|
| `index.html` | The app |
| `config.js` | The made-up person, jobs and applications |
| `demo-job.html` | The made-up application form |
| `Applai_Video.mp4` | The explainer video |
| `pdf-font.js`, `resume-font.js` | Carlito, for the PDFs ([license](FONT_LICENSE.txt)) |
| `Applai_Starter.zip` | The starter kit for your own copy |
