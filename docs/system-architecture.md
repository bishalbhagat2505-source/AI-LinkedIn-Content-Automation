# System Architecture

## Project: AI-Powered LinkedIn Content Intelligence & Automation System

### Overall Architecture

The project consists of two connected Make.com scenarios.

### Scenario 1 – Daily AI Content Generator

1. A scheduled trigger starts the workflow.
2. Gemini API generates three LinkedIn content ideas.
3. JSON parsing extracts the generated data.
4. An Iterator processes the three ideas individually.
5. Google Sheets stores the ideas in the Content Idea Bank.
6. The selected idea is developed into a complete LinkedIn post draft.
7. The generated draft is stored in Google Sheets with Pending status.

### Scenario 2 – LinkedIn Post Generator

1. Google Sheets provides the post details.
2. The workflow checks the approval status.
3. Approved posts proceed to image generation or image retrieval.
4. Cloudflare Worker receives the image prompt.
5. Cloudflare Workers AI generates the image using Flux.
6. The generated image is stored in Google Drive.
7. Make.com downloads the image as binary data.
8. The LinkedIn integration publishes the post with its image.
9. The workflow updates the Google Sheet with the publishing status and LinkedIn post details.

### Technologies

- Make.com – Workflow automation
- Gemini API – Content idea and post generation
- Google Sheets – Content and approval database
- Cloudflare Workers – Backend request handling
- Cloudflare Workers AI – Image generation
- Flux – Image-generation model
- Google Drive – Image storage
- LinkedIn API integration – Post publishing

### Human Approval

The system uses a human approval step before publishing. Generated content is not automatically published without approval.

### Architecture Flow

Content Generation → Idea Storage → Post Draft → Human Approval → Image Generation → Image Storage → LinkedIn Publishing → Status Update