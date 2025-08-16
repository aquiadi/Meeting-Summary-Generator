# Meeting Summary Generator

A simple web app that takes your messy meeting notes and turns them into clean, shareable summaries using AI.

## What it does

Upload a text file with your meeting transcript, tell the AI what kind of summary you want, and get back a polished summary you can edit and email to your team.

## Getting started

### You'll need
- Node.js (version 18 or higher)
- A Groq API key (free at [console.groq.com](https://console.groq.com))

### Setup
1. Clone this repo and install dependencies:
```bash
npm install
```

2. Create a `.env.local` file in the root folder:
```
GROQ_API_KEY=your_api_key_here
```

3. Start the app:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and you're ready to go.

## How to use it

### 1. Upload your meeting notes
Click the upload area and select a text file (.txt, .doc, or .docx) containing your meeting transcript or notes. You'll see a preview of what was uploaded.

### 2. Tell it what you want
In the prompt box, describe the kind of summary you're looking for. Some examples:
- "Create bullet points with action items"
- "Write a brief executive summary"
- "List the key decisions made"
- "Summarize this for someone who wasn't in the meeting"

Press Enter or click "Generate Summary" when ready.

### 3. Edit and share
The AI will generate a summary that you can edit directly in the text box. When you're happy with it, click "Send via Email" to open your email app with the summary ready to send.

## Tips

- **Better transcripts = better summaries**: The cleaner your input, the better the output
- **Be specific in your prompts**: Instead of "summarize this," try "create 3 bullet points focusing on budget decisions"
- **The summary is fully editable**: Feel free to add context, fix mistakes, or reorganize
- **Works with any text file**: Meeting notes, call transcripts, interview notes, etc.

## What's included

- File upload with preview
- AI-powered summarization using Groq's Llama 3 model
- Editable text output
- Direct email integration
- Clean, minimal interface

## Troubleshooting

**"Failed to generate summary"**
- Check that your Groq API key is correct in `.env.local`
- Make sure you have both a file uploaded and a prompt entered

**Email button not working**
- The app uses your system's default email client
- Make sure you have an email app configured (Gmail, Outlook, Apple Mail, etc.)

**File won't upload**
- Only .txt, .doc, and .docx files are supported
- Try saving your file as plain text (.txt) if you're having issues

## Built with

- Next.js 14 (React framework)
- Groq SDK (AI integration)
- Tailwind CSS (styling)

That's it. No complicated setup, no user accounts, just upload → prompt → summary → email.
