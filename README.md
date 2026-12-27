# AI Mock Interviewer JS: Five Questions, Honest Grade

Type a target role and a strict hiring manager persona asks technical questions one at a time in a chat, pushes back on vague answers, and finishes with a Pass or Fail grade. Conversation history lives in a server session.

Write-up with honest limits: https://muhammadrauf.com/ai-mock-interviewer-js-technical-interview-practice/

## Honest scope

- Nobody counts the questions. There is no counter, progress indicator, or end state in code. Five exists only in the system prompt, clarification follow-ups blur the count, and the route accepts messages forever after the grade.
- The typed role becomes a system message. It is pasted into the most trusted slot in the conversation with no type, length, or presence validation. A missing role interviews for undefined, and role changes after the session starts are silently ignored.
- Grade with no rubric. No per-question scoring, topic coverage, difficulty calibration, pass threshold, or evidence quotes. Temperature 0.5 means the same answers can grade differently, and grade presence is never validated. Read Pass or Fail as practice feedback, not readiness.
- Ghost interview after refresh. History sits in the default in-memory session store with a built-in secret fallback and no cookie options. Restart wipes interviews, refresh hides the transcript while the server continues the old session. No copy, download, save, or weak-topic review.
- Credit: real server-side history, strict persona prompt that withholds answers, messages rendered as safe plain text, working reset, empty role and empty answer refused.
- Page gaps: single-line answer input, no Enter to send, Send never disabled so parallel answers race, server errors show undefined in chat, no labels, viewport, or announcements.
- Route unauthenticated with no rate limit, quota, timeout, output cap, or cost ceiling. Full history resent every turn to an older hardcoded model, empty message still buys a call, answers go to a third-party model with no page disclosure. Empty licence and ignore files replaced in this cleanup. Test asserts true equals true.

## Installation

```bash
git clone https://github.com/muhammadrauf786/AI-Mock-Interviewer-JS.git
cd AI-Mock-Interviewer-JS
npm install
# Create a .env file with OPENAI_API_KEY and SESSION_SECRET, then:
npm start
```

## Usage

Start the server, open the local page, enter a plain target role, and answer one question at a time. Keep it local, do not paste confidential employer material, and do not expose it publicly on your own key until limits exist.

## Testing

Syntax checks were run on all three JavaScript files on 28 December 2026 and passed. The existing test was run and passed, but it only asserts true equals true. No server, browser, interview, or model call was run. This README is based on a static trace of the committed source.

## Build order

1. Count questions in code, show progress, end state after grade.
2. Role as data, never a system message, validated.
3. Rubric with per-question evidence quotes and threshold.
4. Difficulty and topic controls per role.
5. Textarea answers, Enter to send, loading state.
6. Check response success, show real errors.
7. Transcript copy, download, weak-topic review.
8. Proper session store, secret required, cookie options.
9. Rate limits, quota, timeout, history cap if hosted.
10. Real tests for counting, role handling, session, errors.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Every grading claim needs a rubric behind it.

## License

MIT, see [LICENSE](LICENSE).
