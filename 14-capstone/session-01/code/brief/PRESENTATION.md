# Presentation guide

A short talk and a live demo, in front of the class. The audience are developers who know ShopLite as well as you do:
skip what they know, show what's new and why it's built that way.

## Structure: six parts

1. **The problem** (one slide). The user story in the customer's or admin's words, and why the shop needs it.
2. **The rules** (one slide). The three business rules that shaped the code most, with their numbers.
3. **The demo.** Follow the spec's use case step by step, then **one exception** (a refused request, a limit
   reached). Narrate what the shop and the API do, not where you click.
4. **One decision** (one slide). Something you chose between two ways of doing it: what the options were, what you
   chose and why. A diagram or 10 lines of code, not a whole file.
5. **One bug** (one slide). Something that went wrong, how you found it (a test, the trace, a log) and what the fix
   was. The best ones were found by a test you wrote first.
6. **The evidence and what's next** (one slide). The traceability report (all green), the release, and the open
   questions from your spec.

About six slides and the demo. Use the track's slide theme or plain slides; no animations needed.

## Before you present

- [ ] Fresh stack: `docker compose down -v && docker compose up -d && docker compose run --rm seed` (or your seed
      command), so the demo starts from known data.
- [ ] A demo script (`../templates/DEMO-SCRIPT.md`): each step, what to type, what should appear. Practise it twice.
- [ ] Accounts ready: an admin and a customer, signed in in two different browsers (or a normal and a private window).
- [ ] Zoom the browser to 125–150% so the back row can read it; hide bookmarks and notifications.
- [ ] A backup: screenshots of each demo step in your slides' appendix, in case the network or Docker fails.
- [ ] The traceability report open in a tab (`reports/traceability.md`).

## Questions you may be asked

- Show me the test for criterion X. Why is that the right Given?
- What happens if two people do this at the same time?
- Where does the shop check this, and where does the API? Why both?
- What does a guest see? A customer who isn't the owner?
- Which rule was the hardest to test, and how did you test it?
- What would you change if you started again?
- What did an AI assistant help with, and what did you have to fix in what it gave you?

## How it's marked

Criterion 7 of [`RUBRIC.md`](RUBRIC.md). *Excellent* means the demo follows the use case live, including an
exception, and you answer questions from the code.
