# Sarvam AI Assistant

## Current State
New project with empty backend and frontend.

## Requested Changes (Diff)

### Add
- AI chat interface powered by Sarvam AI's chat completion API
- Language selector supporting major Indian languages (Hindi, Tamil, Telugu, Kannada, Malayalam, Bengali, Gujarati, Marathi, Punjabi, English)
- Chat history display with user and assistant messages
- Text input with send button
- Translation feature: translate user messages to/from selected Indian language using Sarvam AI Translate API
- Backend HTTP outcall to Sarvam AI `/chat/completions` endpoint
- Backend HTTP outcall to Sarvam AI `/translate` endpoint
- Sarvam AI API key stored/configured in backend

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Select `http-outcalls` component for backend HTTP calls to Sarvam AI
2. Generate Motoko backend with:
   - `sendMessage(message: Text, language: Text): async Text` -- calls Sarvam AI chat API
   - `translateText(text: Text, sourceLang: Text, targetLang: Text): async Text` -- calls Sarvam AI translate API
3. Frontend: chat UI with language selector, message bubbles, input area, loading states
