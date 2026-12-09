# Workflow Documentation
## AI-Powered LinkedIn Content Intelligence & Automation System

## 1. Project Overview

This project is an AI-powered LinkedIn content automation system designed to simplify the process of generating content ideas, creating LinkedIn post drafts, generating images and publishing approved content.

The system uses two separate Make.com scenarios that work together.

- Scenario 1: Daily AI Content Generator
- Scenario 2: LinkedIn Post Generator

The system uses Gemini API for text generation, Cloudflare Workers AI for image generation, Google Sheets for storing content and managing approval, Google Drive for image storage, and LinkedIn integration for publishing.

---

# 2. Scenario 1 – Daily AI Content Generator

## Objective

The objective of this scenario is to automatically generate three LinkedIn content ideas every day and develop one selected idea into a complete post draft.

## Workflow Steps

### Step 1: Scheduled Trigger

The scenario starts automatically according to its configured daily schedule.

### Step 2: Gemini API – Content Generation

An HTTP request sends a prompt to the Gemini API.

The prompt instructs the AI to generate three content ideas based on the project's selected themes:

- Data Analytics
- Python and SQL
- Artificial Intelligence and Automation
- Machine Learning
- Career and Learning Journey
- Business and Entrepreneurship
- Trending Technology

Each idea contains relevant information such as:

- Idea ID
- Topic
- Category
- Hook
- Post type
- Target audience
- Image concept

The AI also identifies one idea to develop into a complete LinkedIn post draft.

### Step 3: JSON Parsing

The response from Gemini is processed using a JSON parsing module.

This converts the generated response into structured data that Make.com can use in subsequent modules.

### Step 4: Router – Workflow Separation

A router separates the workflow into two independent processing paths.

**Route A – Content Idea Storage**

**Route B – Selected Post Draft Storage**

### Step 5: Iterator – Processing Multiple Ideas

The Iterator processes the generated ideas individually.

Since Gemini generates three ideas, the Iterator produces three separate bundles.

Each bundle represents one content idea.

### Step 6: Google Sheets – Content Idea Bank

Each idea is stored as a separate row in the Content Idea Bank spreadsheet.

The stored information includes:

- Idea ID
- Generated date
- Topic
- Category
- Hook
- Post type
- Target audience
- Image concept
- Selection status

The selected idea is marked as Selected, while the other ideas are marked as Not Selected.

### Step 7: Selected Idea – Complete Post Draft

The second router path processes the selected draft.

The generated post content, topic, category, post type, target audience and hashtags are stored in the main Google Sheets content management sheet.

The initial status is set to Pending.

## Scenario 1 Output

At the end of this scenario:

- Three content ideas are stored in the Content Idea Bank.
- One selected idea is developed into a complete LinkedIn post.
- The generated post is stored with Pending approval status.

---

# 3. Scenario 2 – LinkedIn Post Generator

## Objective

This scenario manages the next stage of the workflow: processing approved posts, generating or retrieving images, and publishing content on LinkedIn.

## Workflow Steps

### Step 1: Google Sheets – Retrieve Content

The scenario retrieves relevant post records from the main content management spreadsheet.

The workflow uses the post's status and other required fields to determine which records are eligible for processing.

### Step 2: Approval Check

Only posts that have received approval should proceed to publishing.

This introduces a human approval stage and prevents unapproved AI-generated content from being published automatically.

### Step 3: Image Availability Check

The workflow checks whether an image is already available for the approved post.

Depending on the image status, the workflow can use the existing image or follow the image-generation route.

### Step 4: HTTP Request – Cloudflare Worker

When an image needs to be generated, Make.com sends an HTTP POST request to the deployed Cloudflare Worker.

The request contains:

- Image-generation prompt
- Authentication header containing the configured secret key

### Step 5: Cloudflare Worker – Request Validation

The Worker is written in JavaScript.

It performs several operations:

1. Checks that the request uses the POST method.
2. Validates the secret key.
3. Reads the JSON request body.
4. Extracts the image-generation prompt.
5. Calls the configured Cloudflare AI model.

### Step 6: Cloudflare Workers AI – Image Generation

The Worker invokes the Flux image-generation model:

`@cf/black-forest-labs/flux-1-schnell`

The model generates an image based on the supplied prompt.

The Worker converts the generated image data into binary image data and returns it as a JPEG response.

### Step 7: Google Drive – Image Storage

The generated image is uploaded to Google Drive.

The workflow stores the corresponding Drive file ID and image view link in Google Sheets.

The file ID is retained separately because it is required when retrieving the actual image file later.

### Step 8: Google Drive – Download Image

Make.com uses the stored Google Drive file ID to download the image.

The downloaded image is returned as binary data.

This binary data is required by the LinkedIn image-post publishing module.

### Step 9: LinkedIn – Publish Post

The LinkedIn integration receives the required post information, including:

- Generated post content
- Topic/title
- Generated image file

The workflow publishes the approved content as a LinkedIn image post.

### Step 10: Google Sheets – Update Publishing Status

After successful publishing, the workflow updates the corresponding spreadsheet record.

The record can store:

- Publishing status
- LinkedIn post ID
- LinkedIn post URL, when available
- Generated image information

The status should only be updated to Published after the LinkedIn publishing operation succeeds.

## Scenario 2 Output

At the end of this scenario:

- Approved content is processed.
- An image is generated or retrieved.
- The image is stored in Google Drive.
- The approved post is published on LinkedIn.
- Publishing information is updated in Google Sheets.

---

# 4. Data Management

Google Sheets acts as the central content management system for this project.

It is used to:

- Store generated content ideas.
- Maintain complete LinkedIn post drafts.
- Manage approval status.
- Track image generation.
- Store Google Drive image references.
- Maintain LinkedIn publishing information.

Google Drive is used as the image storage location.

---

# 5. Human Approval Mechanism

The system includes a manual approval process.

AI-generated drafts are initially stored with Pending status.

The user reviews the generated content and changes its status to Approved when it is ready for publishing.

Only approved content should enter the publishing workflow.

This helps maintain control over the quality, relevance and accuracy of published content.

---

# 6. Technology Stack

| Technology | Purpose |
|---|---|
| Make.com | Workflow automation and orchestration |
| Gemini API | Content idea and post generation |
| Google Sheets | Content storage and approval management |
| JavaScript | Cloudflare Worker implementation |
| Cloudflare Workers | Backend request handling |
| Cloudflare Workers AI | AI image generation |
| Flux | Image-generation model |
| Google Drive | Image storage |
| LinkedIn integration | LinkedIn post publishing |

---

# 7. Error Handling and Important Considerations

The project uses request validation and error handling within the Cloudflare Worker.

Important implementation considerations include:

- Validating incoming requests.
- Protecting the Worker with a secret key.
- Ensuring the correct JSON structure is passed between modules.
- Using the correct Google Drive file ID when downloading images.
- Passing binary image data to the LinkedIn publishing module.
- Updating publishing status only after successful publication.
- Avoiding duplicate publishing when retrying failed operations.

API keys and secret values should be stored securely and must not be included in public source code or screenshots.

---

# 8. Project Outcome

The project combines AI content generation, workflow automation, image generation, cloud storage and LinkedIn publishing into a connected workflow.

It demonstrates practical applications of:

- API integration
- JSON parsing
- Data processing
- Workflow automation
- AI-powered content generation
- Image-generation API integration
- Backend request handling
- Cloud storage
- Social media automation
- Human-in-the-loop approval

The system reduces repetitive manual work while retaining human control over the final publishing decision.