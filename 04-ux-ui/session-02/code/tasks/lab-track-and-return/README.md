# Practical lab: track and return an order

The research showed two worries after buying: **"Where is my order?"** (Omar called the courier three times) and **"If
it's broken, who pays to send it back?"** (P4). Design ShopLite's flow for both, test it, and improve it.

## Brief

A customer bought the Calm H5 headphones as a guest (no account), paying cash on delivery. They want to (1) see
where the order is and when it arrives, and (2) return it because the left ear crackles.

## Steps

1. **Flow (10 min).** Draw the user flow on paper: entry points (SMS link, the site header), steps, decisions (order
   found or not; return allowed or not; refund how, for a cash order?).
2. **Sketch (10 min).** Crazy 8s on `../../examples/03-wireframes/sketch-sheet.html` for the key screen: the order status page.
3. **Wireframe and prototype (35 min).** Copy `template.html` for each screen (aim for 5–7 pages; name the first one
   `index.html`, because the template's "start again" link points there), link them, keep
   them low fidelity with `wire.css`. Annotate decisions that come from the research.
4. **Test (20 min).** Swap with another group. Run two tasks with two participants using the Session 1 script; collect
   SEQ after each task and SUS at the end (`../../examples/07-usability-kit/`).
5. **Iterate (10 min).** Fix the top two problems, then show before and after.

## Checklist

- Works without an account: order number + phone number.
- Shows a delivery **day**, the current step, and the courier's contact.
- Return: reason, photo (optional), pickup or drop-off, **who pays** (free if faulty), how a cash order is refunded
  (wallet or bank transfer), and what happens next.
- Every page has one clear primary action, a way back, and help.
- Error states: order not found, return window closed.
