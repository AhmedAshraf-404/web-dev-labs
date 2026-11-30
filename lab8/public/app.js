// Frontend for the Mini-Twitter API. Every action calls the Express server with fetch().

const feed = document.getElementById("feed");
const logList = document.getElementById("log");
const form = document.getElementById("post-form");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const editId = document.getElementById("edit-id");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const formTitle = document.getElementById("form-title");

// Small wrapper around fetch that also writes each request to the on-page log
async function api(method, url, body) {
  const options = { method, headers: { "Content-Type": "application/json" } };
  if (body) options.body = JSON.stringify(body);
  const res = await fetch(url, options);
  const li = document.createElement("li");
  li.innerHTML = `<span class="method ${method}">${method}</span> ${url} <span class="status s${String(res.status)[0]}">${res.status}</span>`;
  logList.prepend(li);
  if (res.status === 204) return null;
  const data = await res.json();
  if (!res.ok) throw new Error(data.error || res.statusText);
  return data;
}

function escapeHtml(s) {
  const div = document.createElement("div");
  div.textContent = s;
  return div.innerHTML;
}

async function loadPosts() {
  const posts = await api("GET", "/posts");
  document.getElementById("count").textContent = `(${posts.length})`;
  feed.innerHTML = posts.length ? "" : `<p class="muted">No posts yet.</p>`;
  for (const post of [...posts].reverse()) {
    feed.appendChild(await renderPost(post));
  }
}

async function renderPost(post) {
  const comments = await api("GET", `/posts/${post.id}/comments`);
  const el = document.createElement("article");
  el.className = "card post";
  el.innerHTML = `
    <div class="row between">
      <h3>${escapeHtml(post.title)} <span class="muted">#${post.id}</span></h3>
      <div class="row">
        <button class="secondary small" data-edit>Edit</button>
        <button class="danger small" data-delete>Delete</button>
      </div>
    </div>
    <p>${escapeHtml(post.content)}</p>
    <p class="muted small-text">${new Date(post.createdAt).toLocaleString()}${post.updatedAt ? " · edited" : ""}</p>
    <div class="comments">
      <h4>Comments (${comments.length})</h4>
      ${comments.map((c) => `<p class="comment">${escapeHtml(c.content)}</p>`).join("")}
      <form class="row" data-comment>
        <input placeholder="Write a comment..." required />
        <button type="submit" class="small">Comment</button>
      </form>
    </div>`;

  el.querySelector("[data-delete]").onclick = async () => {
    await api("DELETE", `/posts/${post.id}`);
    loadPosts();
  };
  el.querySelector("[data-edit]").onclick = () => {
    editId.value = post.id;
    titleInput.value = post.title;
    contentInput.value = post.content;
    formTitle.textContent = `Edit post #${post.id}`;
    submitBtn.textContent = "Save";
    cancelBtn.hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  el.querySelector("[data-comment]").onsubmit = async (e) => {
    e.preventDefault();
    const input = e.target.querySelector("input");
    await api("POST", `/posts/${post.id}/comments`, { content: input.value });
    loadPosts();
  };
  return el;
}

function resetForm() {
  form.reset();
  editId.value = "";
  formTitle.textContent = "New post";
  submitBtn.textContent = "Post";
  cancelBtn.hidden = true;
}

form.onsubmit = async (e) => {
  e.preventDefault();
  const body = { title: titleInput.value, content: contentInput.value };
  if (editId.value) {
    await api("PUT", `/posts/${editId.value}`, body);
  } else {
    await api("POST", "/posts", body);
  }
  resetForm();
  loadPosts();
};

cancelBtn.onclick = resetForm;
document.getElementById("refresh-btn").onclick = loadPosts;

document.getElementById("find-form").onsubmit = async (e) => {
  e.preventDefault();
  const out = document.getElementById("find-result");
  out.hidden = false;
  try {
    const post = await api("GET", `/posts/${document.getElementById("find-id").value}`);
    out.textContent = JSON.stringify(post, null, 2);
    out.className = "";
  } catch (err) {
    out.textContent = `Error: ${err.message}`;
    out.className = "error";
  }
};

loadPosts();
