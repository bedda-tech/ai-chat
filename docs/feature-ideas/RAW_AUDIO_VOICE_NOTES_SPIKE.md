# Spike: opt-in raw-audio voice notes (task #22094)

Date: 2026-12-21. Idea source: T3 Code 0.1.17 (Voice > Raw audio). Analysis only, no code changed.

## Current state
- `components/voice-recorder-button.tsx` records via MediaRecorder, POSTs to `/api/transcribe` (OpenAI `whisper-1`), and appends the text to the input. The audio is discarded, so nothing is playable in the thread.
- `/api/files/upload` already allows audio MIME types (mp3, wav, m4a, webm, ogg), so an audio attachment can be stored.
- `lib/ai/models-data.json` has `capabilities.vision` but no `audio` flag. `sanitizeMessagesForProvider` strips image parts for non-vision models and would need the same for audio parts.

## Which routes could accept audio input
Via the AI SDK `file` part with an `audio/*` mediaType through the gateway:
- Gemini: `google-gemini-2.5-flash`, `2.5-flash-lite`, `2.5-pro`, `3.8-flash`, `3.1-pro-preview`. Native audio understanding. Best fit.
- OpenAI: only the dedicated audio models (gpt-4o-audio family) accept audio. None of the GPT-5.x / 4.1 / o-series entries in our catalog do, so treat them as no.
- Anthropic (Claude 4.x/5.x): no audio input. No.
- DeepSeek, GLM, gpt-oss, Gemma: no.
Unverified: the gateway's pass-through of audio parts for Gemini. Check this on a preview before any build.

## Cost per minute (from my recall of public pricing, not re-checked today)
- Gemini audio is about 32 tokens/sec, roughly 1,900 tokens/min. At about $1.00/M audio input on 2.5 Flash that is about $0.002/min. Flash-Lite is lower. 2.5 Pro is about $0.005/min.
- Today's Whisper transcription is $0.006/min, plus the text-model cost of the transcript.
- Raw audio stays in context on every later turn (re-sent history), so a Gemini thread pays the audio tokens each turn unless caching applies. That is the real cost risk.

## Shape if built
1. Per-device opt-in (localStorage flag, off by default) in a settings toggle.
2. On stop: upload the blob to the existing upload route, attach as an audio file part, and render an `<audio controls>` player in `message.tsx`.
3. Send raw only if the selected model is audio-capable (new `capabilities.audio` flag, Gemini only). Otherwise run `/api/transcribe` and send text, keeping the audio attached for playback.
4. Sanitize audio parts when the user switches to a non-audio model mid-thread (replace with transcript).
5. Add a size and duration cap (for example 5 min) and count it against rate limits.

## Go / no-go
**No-go before launch.** Feature freeze was 18 Dec and GTM is 1 Jan 2027. The change touches the upload, message render, model-config and sanitize paths. Only 5 of 31 models benefit, and mid-thread model switching is a core product promise that raw audio complicates.
**Conditional go after launch** as a Gemini-only opt-in, if users ask for playable voice notes. Cheapest first slice: keep the audio for playback and still transcribe. That needs no model-capability work.
