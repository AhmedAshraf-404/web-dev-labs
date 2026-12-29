// Frontend for the Course Management API. Every action calls /api/courses with fetch().
const API = "/api/courses";
const $ = (id) => document.getElementById(id);
const fields = ["title", "instructor", "price", "category", "description"];

async function api(method, url, body) {
  const options = { method, headers: { "Content-Type": "application/json" } };
  if (body) options.body = JSON.stringify(body);
  const res = await fetch(url, options);
  const li = document.createElement("li");
  li.innerHTML = `<span class="method ${method}">${method}</span> ${url} <span class="status s${String(res.status)[0]}">${res.status}</span>`;
  $("log").prepend(li);
  const data = await res.json();
  if (!res.ok) throw new Error(data.details ? data.details.join(", ") : data.error);
  return data;
}

function esc(s) {
  const d = document.createElement("div");
  d.textContent = s;
  return d.innerHTML;
}

async function loadCourses() {
  const category = $("filter").value;
  const url = category ? `${API}?category=${encodeURIComponent(category)}` : API;
  const courses = await api("GET", url);
  $("count").textContent = `(${courses.length})`;
  $("courses").innerHTML = courses.length ? "" : `<p class="muted">No courses found.</p>`;
  for (const c of courses) $("courses").appendChild(renderCourse(c));
}

function renderCourse(c) {
  const el = document.createElement("article");
  el.className = "card course";
  el.innerHTML = `
    <span class="tag">${esc(c.category)}</span>
    <h3>${esc(c.title)}</h3>
    <p class="muted">by ${esc(c.instructor)}</p>
    <p>${esc(c.description)}</p>
    <div class="row between stats">
      <strong class="price">${c.price.toLocaleString()} EGP</strong>
      <span>${c.enrolledStudents.toLocaleString()} students</span>
    </div>
    <p class="id">_id: ${c._id}</p>
    <div class="row actions">
      <button class="small" data-enroll>Enroll</button>
      <button class="small secondary" data-edit>Edit</button>
      <button class="small danger" data-delete>Delete</button>
    </div>`;
  el.querySelector("[data-enroll]").onclick = async () => {
    await api("PATCH", `${API}/${c._id}/enroll`);
    loadCourses();
  };
  el.querySelector("[data-delete]").onclick = async () => {
    await api("DELETE", `${API}/${c._id}`);
    loadCourses();
  };
  el.querySelector("[data-edit]").onclick = async () => {
    const course = await api("GET", `${API}/${c._id}`);
    $("edit-id").value = course._id;
    fields.forEach((f) => ($(f).value = course[f]));
    $("form-title").textContent = "Edit course";
    $("submit-btn").textContent = "Save changes";
    $("cancel-btn").hidden = false;
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return el;
}

function resetForm() {
  $("course-form").reset();
  $("edit-id").value = "";
  $("form-title").textContent = "Add a course";
  $("submit-btn").textContent = "Add course";
  $("cancel-btn").hidden = true;
  $("form-error").textContent = "";
}

$("course-form").onsubmit = async (e) => {
  e.preventDefault();
  const body = {};
  fields.forEach((f) => (body[f] = $(f).value));
  body.price = Number(body.price);
  try {
    if ($("edit-id").value) await api("PUT", `${API}/${$("edit-id").value}`, body);
    else await api("POST", API, body);
    resetForm();
    loadCourses();
  } catch (err) {
    $("form-error").textContent = err.message;
  }
};

$("cancel-btn").onclick = resetForm;
$("filter").onchange = loadCourses;
loadCourses();
