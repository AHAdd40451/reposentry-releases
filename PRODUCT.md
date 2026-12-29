# Product

<!-- impeccable:product-schema 1 -->

## Platform

web (this repo: the marketing site and downloads; the product itself is a Windows desktop app, Mac coming soon)

## Users
The primary buyer is the owner of a software house: a team of roughly 5 to 50 people building software for clients. They run the team, answer to clients, send invoices, and carry the risk when a developer's computer gets infected. Secondary audiences who use the product but don't buy it: team leads, developers (members) and the clients themselves (free accounts).

## Product Purpose
RepoSentry is one desktop app where a software house runs its work and keeps every computer safe: a board with tickets the AI writes and checks against the code that was pushed, encrypted chat and notes, calls and meetings with AI notes, screen-recorded videos, a client portal with milestones and invoices, teams and roles, and protection that checks every repository before it can run on a developer's computer. Success: an owner replaces several tools (a board, a chat, a call tool, a client portal, invoicing) with one app, and no developer's computer gets infected by a poisoned repo.

## Positioning
Security plus an all-in-one workspace (the user's own words: "security + all in one workspace"). What a neighbouring product can't truthfully copy: the workspace and the machine protection are one product. The same app that holds the board and the client chat scans every clone on the developer's computer before `npm install`, an editor or a script can run it, blocks install scripts, keeps secrets out of git, and undoes malicious force-pushes on GitHub. The engine is written in Rust; chat and notes are encrypted in transit and at rest.

## Operating Context
- Software houses whose developers take on take-home tests and clone unknown repos. Fake job interviews with poisoned repos ("Contagious Interview", tied to North Korean groups) are an active 2026 threat to exactly these developers.
- Owners work with clients across several projects; clients join by invitation, free, and one client login follows projects at several companies.
- Upwork-style milestones with a price and a due date; invoices sent with a milestone.
- GitHub repos linked to projects for the AI checks.

## Capabilities and Constraints
- Price (from lib/config.ts): Personal is $5 a month for one person on up to 2 computers (their own workspace, no team); the team plan is $10 a month for 5 people; each extra person is $3 a month; clients are free; 7-day free trial started inside the app with no card (a second company starts when a card is added); 50 AI checks per seat; 250 extra AI checks for $5.
- Windows 10 and 11 today (Git installed); Mac app coming soon.
- Repos are scanned on the computer; only the few suspicious lines go to the AI, never the codebase. Owners see results, never code.
- Chat and notes are encrypted in transit and at rest (key in AWS KMS), not end to end. Only a note locked with a notes password is encrypted on the device first. There is no recovery key any more (since 21 December 2026).
- Calls are recorded only when someone turns on AI notes or records, and everyone sees it.
- Free public GitHub repo check at /scan.
- The company: Code Rivals Ltd (England and Wales).

## Brand Commitments
- Name: RepoSentry. Logo files in public/brand (mark #121212 with a blue dot #2568F3).
- The user is happy with the current site's content and wants it kept largely, with the designer's own input on structure.

## Evidence on Hand
- A live download count from the API (components/Download.tsx).
- No customer names, logos, testimonials, ratings or usage figures. None may be invented.

## Product Principles
1. One app replaces the stack: show the real product, not promises.
2. Security is built into the workspace, never bolted on; say how it works, plainly.
3. The owner's money and the client's trust come first: price in the open, clients free.
4. Privacy by mechanism: say what we can't see and why.
