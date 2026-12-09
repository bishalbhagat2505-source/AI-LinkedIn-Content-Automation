# AI-Powered LinkedIn Content Intelligence & Automation System

An AI-powered workflow that generates LinkedIn content ideas and post drafts, creates or retrieves images, and publishes approved content using Make.com, Gemini, Cloudflare Workers AI, Google Drive, and LinkedIn.

## Project Overview

The system consists of two connected Make.com scenarios:

1. **Daily AI Content Generator** creates three content ideas on a configured schedule, saves them to Google Sheets, and develops one selected idea into a complete draft.
2. **LinkedIn Post Generator** processes approved drafts, generates or retrieves an image, stores it in Google Drive, publishes the post on LinkedIn, and records the publishing result.

Google Sheets acts as the central content and approval tracker. A human review step keeps generated drafts from being published before they are approved.

## Key Features

- Scheduled generation of three LinkedIn content ideas.
- Gemini-powered idea and post-draft generation.
- Structured storage of ideas and drafts in Google Sheets.
- Human approval before publishing.
- Optional image generation through a JavaScript Cloudflare Worker and Workers AI Flux.
- Image storage and retrieval using Google Drive.
- LinkedIn image-post publishing and publishing-status tracking.

## Architecture

```text
SCENARIO 1 — DAILY AI CONTENT GENERATOR
Scheduled trigger → Gemini → JSON parsing → Router
                                      ├─ Iterator → Content Idea Bank (Sheets)
                                      └─ Selected idea → Post draft (Pending)

                              Human review and approval
                                           ↓
SCENARIO 2 — LINKEDIN POST GENERATOR
Approved post → Image availability check
                  ├─ Existing image
                  └─ Cloudflare Worker → Workers AI (Flux)
                                           ↓
                              Google Drive image storage
                                           ↓
                              LinkedIn post publishing
                                           ↓
                             Google Sheets status update
```

### Scenario 1: Daily AI Content Generator

The scenario runs on its configured schedule. Gemini generates three ideas in structured form; Make.com parses the response, saves the ideas individually, and stores the selected idea as a complete post draft with **Pending** status.

### Scenario 2: LinkedIn Post Generator

The scenario checks the post's approval and image status. When an image is needed, Make.com sends the prompt to the Cloudflare Worker, which invokes the Flux image-generation model and returns image data. The workflow stores and retrieves the image through Google Drive, publishes the approved post, and updates the sheet after publishing.

## Workflow Screenshots

### Daily AI Content Generator

![Daily AI Content Generator scenario](Screenshots/daily-content-generator.png.png)

### LinkedIn Post Generator

![LinkedIn Post Generator scenario](Screenshots/linkedin-post-generator.png.png)

## Technology Stack

| Technology | Purpose |
| --- | --- |
| Make.com | Workflow automation and orchestration |
| Gemini API | Content idea and post generation |
| Google Sheets | Content storage and approval tracking |
| JavaScript | Cloudflare Worker implementation |
| Cloudflare Workers | Backend request handling |
| Cloudflare Workers AI with Flux | Image generation using `@cf/black-forest-labs/flux-1-schnell` |
| Google Drive | Generated image storage |
| LinkedIn integration | Publishing approved posts |

## Repository Contents

- `cloudflare-worker/worker.js` — Worker endpoint for validating requests and returning generated image data.
- `cloudflare-worker/Worker_Architecture.png` — Worker architecture visual.
- `docs/workflow-documentation.md` — Detailed steps for both Make.com scenarios.
- `docs/system-architecture.md` — Overall system architecture.
- `docs/worker-explanation.md` — Cloudflare Worker behavior and implementation overview.
- `Screenshots/` — Screenshots of both Make.com scenarios.

## Cloudflare Worker

The Worker acts as a backend bridge between Make.com and Cloudflare Workers AI. It accepts an HTTP POST request, validates the configured request secret, extracts the image prompt, invokes Flux, and returns the generated image as JPEG data.

- **Source:** [`cloudflare-worker/worker.js`](cloudflare-worker/worker.js)
- **Architecture visual:** [`cloudflare-worker/Worker_Architecture.png`](cloudflare-worker/Worker_Architecture.png)
- **Explanation:** [`docs/worker-explanation.md`](docs/worker-explanation.md)

## Setup and Configuration

This project uses external services and account-specific Make.com scenarios. To reproduce the workflow:

1. Configure the Google Sheets used for idea storage, draft management, and approval.
2. Set up the Gemini request and the daily content-generation scenario in Make.com.
3. Deploy `cloudflare-worker/worker.js` with the required Workers AI binding.
4. Store the Worker request secret securely in Cloudflare and configure the corresponding Make.com request header.
5. Connect Google Drive for image storage and retrieval.
6. Configure the LinkedIn publishing integration and the approval/status fields.
7. Test the workflow with a draft before enabling its regular schedule.

Exact connection IDs, endpoint URLs, and credentials depend on your accounts and are not included here.

## Security and Publishing Control

- Never commit API keys, access tokens, passwords, or the Worker request secret.
- Keep secrets in Make.com connection settings and Cloudflare Worker secrets.
- Review generated drafts and set them to **Approved** before they enter the publishing workflow.
- Update a post to **Published** only after the LinkedIn publishing operation succeeds.

## Documentation

| Document | Description |
| --- | --- |
| [System Architecture](docs/system-architecture.md) | Overall architecture and technology flow |
| [Workflow Documentation](docs/workflow-documentation.md) | Detailed explanation of both scenarios |
| [Worker Explanation](docs/worker-explanation.md) | Worker functionality and code explanation |

## Workflow Summary

**Content generation → Idea storage → Draft creation → Human approval → Image generation or retrieval → LinkedIn publishing → Status update**

## Author

**Bishal Bhagat**

- GitHub: [bishalbhagat2505-source](https://github.com/bishalbhagat2505-source)
- LinkedIn: [Bishal Bhagat](https://www.linkedin.com/in/bishal-bhagat-453ba1175/)

---

*This project demonstrates an end-to-end workflow combining AI content generation, no-code automation, image generation, cloud storage, and human-in-the-loop publishing.*


