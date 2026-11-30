# Lab 8 – Servers & Node.js (Mini-Twitter API)

**Ahmed Ashraf Ali Ibrahim – 24p0405** · CSE343 Web Development

An Express server that implements the Mini-Twitter REST API designed in the previous lab.
Data is kept in JavaScript arrays in memory, so it resets when the server restarts.

## Endpoints

| Method | Path | Body | Response |
|---|---|---|---|
| GET | `/posts` | – | 200, array of posts |
| POST | `/posts` | `{"title", "content"}` | 201, the new post |
| GET | `/posts/:id` | – | 200, the post (404 if missing) |
| PUT | `/posts/:id` | `{"title"?, "content"?}` | 200, the updated post |
| DELETE | `/posts/:id` | – | 204 (also deletes its comments) |
| GET | `/posts/:id/comments` | – | 200, array of comments |
| POST | `/posts/:id/comments` | `{"content"}` | 201, the new comment |

## Run

```bash
cd lab8
npm install
npm start
```

Then open http://localhost:3000 – the frontend in `public/` calls every endpoint with `fetch()`.
