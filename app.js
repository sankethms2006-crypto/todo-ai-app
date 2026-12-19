"use strict";

const STORAGE_KEY = "gather.posts.v1";
const starterPosts = [
  {
    id: "starter-1",
    name: "Maya Chen",
    initials: "MC",
    avatarClass: "avatar-sage",
    createdAt: Date.now() - 1000 * 60 * 34,
    content: "Took the long way home today and found the tiniest bookshop tucked between two cafés. A good reminder that getting a little lost can be lovely. 🌿",
    comments: [
      { name: "Theo Brooks", initials: "TB", content: "Adding this to my weekend wandering list!" },
      { name: "You", initials: "Y", content: "That sounds like such a lovely find." }
    ]
  },
  {
    id: "starter-2",
    name: "Jordan Lee",
    initials: "JL",
    avatarClass: "avatar-coral",
    createdAt: Date.now() - 1000 * 60 * 60 * 3,
    content: "Tiny win: I finally made the recipe I've been saving for months. It was every bit as good as I hoped.",
    comments: []
  },
  {
    id: "starter-3",
    name: "Amara Okafor",
    initials: "AO",
    avatarClass: "avatar-lilac",
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
    content: "A little appreciation post for people who remember the small things. It means more than you know. 💛",
    comments: [
      { name: "Maya Chen", initials: "MC", content: "The small things are the big things, really." }
    ]
  }
];

const postList = document.querySelector("#posts");
const postForm = document.querySelector("#post-form");
const postInput = document.querySelector("#post-content");
const postCounter = document.querySelector("#post-counter");
const appMessage = document.querySelector("#app-message");

function loadPosts() {
  try {
    const savedPosts = localStorage.getItem(STORAGE_KEY);
    if (savedPosts === null) {
      return starterPosts;
    }

    const parsedPosts = JSON.parse(savedPosts);
    if (!Array.isArray(parsedPosts)) {
      throw new TypeError("Saved posts must be an array.");
    }
    return parsedPosts;
  } catch (error) {
    console.error("Could not load saved posts:", error);
    appMessage.textContent = "We couldn’t load your saved posts. Showing the community feed instead.";
    return starterPosts;
  }
}

let posts = loadPosts();

function savePosts() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
    appMessage.textContent = "";
  } catch (error) {
    console.error("Could not save posts:", error);
    appMessage.textContent = "Your update is visible for now, but couldn’t be saved on this device.";
  }
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function formatTime(timestamp) {
  const minutes = Math.max(0, Math.floor((Date.now() - timestamp) / 60000));
  if (minutes < 1) return "just now";
  if (minutes < 60) return `${minutes}m ago`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours}h ago`;
  return `${Math.floor(hours / 24)}d ago`;
}

function renderComment(comment) {
  return `
    <div class="comment-item">
      <div class="comment-avatar" aria-hidden="true">${escapeHtml(comment.initials)}</div>
      <div class="comment-bubble">
        <span class="comment-name">${escapeHtml(comment.name)}</span>
        ${escapeHtml(comment.content)}
      </div>
    </div>`;
}

function renderPost(post) {
  const comments = Array.isArray(post.comments) ? post.comments : [];
  const avatarClass = post.avatarClass || "avatar-sage";
  return `
    <article class="post-card" id="post-${escapeHtml(post.id)}" aria-label="Post by ${escapeHtml(post.name)}">
      <div class="post-inner">
        <div class="d-flex align-items-center gap-3">
          <div class="avatar ${escapeHtml(avatarClass)}" aria-hidden="true">${escapeHtml(post.initials)}</div>
          <div class="post-author">
            <h3 class="author-name">${escapeHtml(post.name)}</h3>
            <div class="post-meta">${escapeHtml(formatTime(post.createdAt))} <span aria-hidden="true">·</span> Community</div>
          </div>
        </div>
        <p class="post-copy">${escapeHtml(post.content)}</p>
        <div class="post-actions">
          <button class="action-button" type="button" data-action="comment" data-post-id="${escapeHtml(post.id)}" aria-label="Comment on ${escapeHtml(post.name)}’s post">
            <span class="action-icon" aria-hidden="true">◌</span> Comment${comments.length ? ` · ${comments.length}` : ""}
          </button>
          <button class="action-button" type="button" data-action="share" data-post-id="${escapeHtml(post.id)}">
            <span class="action-icon" aria-hidden="true">↗</span> Share
          </button>
        </div>
      </div>
      <section class="comment-panel" aria-label="Comments">
        <div class="comment-list">${comments.map(renderComment).join("")}</div>
        <form class="comment-form" data-post-id="${escapeHtml(post.id)}">
          <label class="visually-hidden" for="comment-${escapeHtml(post.id)}">Write a comment</label>
          <input id="comment-${escapeHtml(post.id)}" class="form-control comment-input" name="comment" type="text" maxlength="280" placeholder="Write a thoughtful comment..." required>
          <button class="comment-submit" type="submit">Reply</button>
        </form>
      </section>
    </article>`;
}

function renderPosts() {
  postList.innerHTML = posts.map(renderPost).join("");
}

postInput.addEventListener("input", () => {
  postCounter.textContent = `${postInput.value.length} / 500`;
});

postForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const content = postInput.value.trim();
  if (!content) {
    postInput.focus();
    return;
  }

  posts.unshift({
    id: `post-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    name: "You",
    initials: "Y",
    avatarClass: "avatar-user",
    createdAt: Date.now(),
    content,
    comments: []
  });
  savePosts();
  renderPosts();
  postForm.reset();
  postCounter.textContent = "0 / 500";
  postInput.focus();
});

postList.addEventListener("submit", (event) => {
  const form = event.target.closest(".comment-form");
  if (!form) return;
  event.preventDefault();

  const input = form.elements.namedItem("comment");
  const content = input.value.trim();
  if (!content) {
    input.focus();
    return;
  }

  const post = posts.find((item) => item.id === form.dataset.postId);
  if (!post) {
    appMessage.textContent = "We couldn’t find that post. Please refresh and try again.";
    return;
  }

  post.comments.push({ name: "You", initials: "Y", content });
  savePosts();
  renderPosts();
  document.querySelector(`#comment-${CSS.escape(post.id)}`)?.focus();
});

postList.addEventListener("click", async (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;

  if (button.dataset.action === "comment") {
    document.querySelector(`#comment-${CSS.escape(button.dataset.postId)}`)?.focus();
    return;
  }

  if (button.dataset.action === "share") {
    const shareUrl = new URL(window.location.href);
    shareUrl.hash = `post-${button.dataset.postId}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: "A post on Gather", url: shareUrl.href });
      } else {
        await navigator.clipboard.writeText(shareUrl.href);
      }
      appMessage.textContent = "Post link ready to share.";
    } catch (error) {
      if (error.name === "AbortError") return;
      console.error("Could not share post:", error);
      appMessage.textContent = "We couldn’t share that post. Please try again.";
    }
  }
});

renderPosts();
