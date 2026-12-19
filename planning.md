# Gather — Simple Social Media App Plan

## Goal

Build a small, welcoming social feed where people can publish posts, leave comments, and share post links. Keep the implementation framework-free: HTML5, CSS, vanilla JavaScript, and Bootstrap.

## Scope

### Included in this first version

- Responsive feed layout with a post composer.
- Create text posts (up to 500 characters).
- Read posts and their comments.
- Add comments (up to 280 characters) to a post.
- Share a post using the device's native share sheet when available, or copy its link.
- Save posts and comments in browser `localStorage` so they remain after refresh on the same device.
- Accessible labels, keyboard-friendly forms, and clear feedback for storage or sharing errors.

### Not included

- Accounts, authentication, or profiles.
- A server, shared multi-user feed, or cross-device synchronization.
- Image/video uploads, direct messages, moderation tools, or notifications.

## Technology

- **HTML5** for semantic page structure and accessible forms.
- **CSS** for the visual design and responsive details.
- **Vanilla JavaScript** for rendering, interactions, and local persistence.
- **Bootstrap 5** for the responsive grid and common layout utilities.

No frontend framework or build step is required. Bootstrap is loaded from its public CDN.

## Files

- `index.html` — application shell and page structure.
- `styles.css` — custom visual design and responsive styling.
- `app.js` — sample feed, post/comment interactions, sharing, and local storage.
- `planning.md` — product scope and implementation notes.

## Data model

Each post contains an ID, author display name and initials, creation timestamp, text, and a list of comments. Each comment contains a display name, initials, and text. The initial prototype uses sample posts; new posts and comments are stored in the browser under `gather.posts.v1`.

## Run locally

Open `index.html` in a modern browser. For clipboard sharing, browser security rules may require serving the folder from localhost (for example, with a lightweight static file server). Data is local to the browser and is not sent to a server.

## Suggested next steps

1. Review the first version's layout and interactions on desktop and mobile.
2. Decide whether the app should remain a local prototype or gain a backend and real user accounts.
3. If adding a backend, define authentication, authorization, input validation, data retention, and moderation requirements before exposing posts to multiple users.
