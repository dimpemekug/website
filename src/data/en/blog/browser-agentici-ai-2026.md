---
title: "Agentic browsers: the AI that browses the web for you"
seoDescription: "The new generation of AI-powered browsers doesn't just answer questions. It clicks, fills out forms, and completes purchases on your behalf."
description: The new generation of AI-powered browsers doesn't just answer questions. It clicks, fills out forms, and completes purchases on your behalf. Here's how they actually work, and where they still trip up.
pubDatetime: 2026-07-10T08:00:00Z
sources:
  - title: "Ask Gemini in Chrome to complete tasks for you with auto browse"
    publisher: "Google Chrome Help"
    url: "https://support.google.com/chrome/answer/16821166?hl=en"
  - title: "Architecting Security for Agentic Capabilities in Chrome"
    publisher: "Google"
    url: "https://blog.google/security/architecting-security-for-agentic/"
  - title: "Computer use tool"
    publisher: "Anthropic"
    url: "https://platform.claude.com/docs/en/agents-and-tools/tool-use/computer-use-tool"
tags:
  - ai-agents
  - browser
  - web-automation
draft: false
related:
  - prompt-injection-sicurezza-agenti-ai-2026
  - intelligenza-artificiale-agentica-2026
  - web-ricerca-ai-risposte-generate
---

For twenty years, the browser has been a fundamentally passive tool: it displayed web pages, and the person in front of the screen decided what to read and where to click. In 2026, that balance is starting to genuinely shift. A new generation of browsers, built around an integrated AI agent rather than a simple address bar, promises to book a flight, compare prices across multiple sites, or fill out a bureaucratic form while the user simply types what they want to achieve.

<figure>
  <img
    src="https://images.unsplash.com/photo-1516110833967-0b5716ca1387?w=1200&q=80"
    alt="Hands on a keyboard in front of a screen with browser windows and code open"
    width="1200"
    height="900"
  />
  <figcaption class="text-center">
    The browser stops being just a window onto the web and becomes an actor that acts on your behalf.
  </figcaption>
</figure>

## How an agentic browser actually works

At the core of these tools sits the same principle behind "computer use" models: the AI observes the screen (or the page's structure), decides on an action — clicking a button, typing into a field, scrolling the page — executes it, observes the result, and repeats the loop until the task is done. It's no longer a chat that suggests what to do; it's an agent that does it directly, inside the same environment you'd use yourself.

Some of these browsers run entirely on the user's side, inside the browser itself; others offload execution to a cloud environment that simulates a real browser, letting the agent keep working even after you close your laptop.

## What they can already do today

- **Filling out repetitive forms.** Bureaucratic documents, refund requests, sign-up forms: tedious but structured tasks, where the agent extracts information from an email or a document and drops it into the right fields.
- **Price comparison and guided purchases.** The agent visits multiple sites, compares prices and availability, and in some cases completes the purchase within spending limits set in advance by the user.
- **Multi-step bookings.** Flights, hotels, restaurants: tasks that require hopping between sites and cross-checking availability and schedules, historically an annoying thing to automate with old-style scripts.
- **In-depth research across multiple sources.** Not just a synthesized answer, but the ability to open ten tabs, actually read them, and come back with a summary that cites specific sources.

## What changes compared with a classic chatbot

A traditional conversational assistant tells you what to do. An agentic browser does it. The difference seems small but radically shifts responsibility: if the chatbot gives bad advice, the person notices before acting on it; if the agent makes a mistake in an action — clicking the wrong button, entering incorrect data into a form that's already been submitted — the error has already happened in the real world.

## The problems still unsolved

1. **Sites built for humans, not for agents.** CAPTCHAs, pop-ups, layouts that keep changing: many web pages are specifically designed to slow automation down, and agents run into them constantly.
2. **[Prompt injection](/en/posts/prompt-injection-sicurezza-agenti-ai-2026/) from visited pages.** A malicious web page can hide instructions designed to manipulate the agent as it browses — an attack vector that didn't exist with chatbots isolated in a chat window.
3. **Payments and authentication.** Handing an agent your credentials or payment details raises questions about who's responsible when something goes wrong, and how reliably spending limits are actually enforced.
4. **Trust and control.** Many users are happy to be advised, but remain cautious about handing over direct control of their online actions, especially around purchases or sensitive data.

> **Tip:** if you're trying an agentic browser for the first time, start with low-risk, easily verifiable tasks — a comparison search, filling out a form without auto-submitting it — before trusting it with purchases or communications you can't undo.

## What to expect from here

Agentic browsers won't replace manual browsing overnight, but they are shifting what "using the web" means: from an activity that demands constant attention to a partial, case-by-case delegation. The challenge for the coming months isn't technical so much as it is about trust: how willing people are to let an agent click on their behalf will depend on how quickly these tools prove they make fewer mistakes, not just that they're faster.
