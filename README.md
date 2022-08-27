# AI Mock Interviewer (JS)

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![EdTech](https://img.shields.io/badge/EdTech-Interviewer-green.svg)

## Description
The "AI Mock Interviewer" is an interactive web chat application that helps job seekers practice for technical interviews. The AI assumes the persona of a strict hiring manager, asks technical questions one by one, evaluates the user's answers, and finally provides a "Pass/Fail" grade with feedback.

## Features
- **Stateful Conversation**: Keeps track of the interview progress (up to 5 questions).
- **Persona Prompting**: Strict evaluator that doesn't easily give away answers.
- **Anti-Prompt Injection**: Hardened system prompt to prevent users from bypassing the evaluation.

## Setup
1. Define your `OPENAI_API_KEY` and `SESSION_SECRET` in a `.env` file.
2. Start the server with `npm start`.
3. Go to `http://localhost:3000`.

**White-Hat Educational Disclaimer:** This project is intended strictly for educational purposes and interview preparation.
