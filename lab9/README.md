# Lab 9 – Course Management API (Express, MongoDB & Routers)

**Ahmed Ashraf Ali Ibrahim – 24p0405** · CSE343 Web Development

A Udemy-style backend for managing courses. Express server, Mongoose for MongoDB, and all course routes kept in an Express Router.

```
lab9/
├── server.js              # Express app, middleware, MongoDB connection, mounts the router
├── routes/
│   └── courseRouter.js    # all /api/courses endpoints (CRUD)
├── models/
│   └── Course.js          # Mongoose schema + model
├── seed.js                # inserts sample courses
└── public/                # frontend served with express.static
```

## Course schema

| Field | Type | Rules |
|---|---|---|
| title | String | required |
| description | String | required |
| instructor | String | required |
| price | Number | required, ≥ 0 |
| category | String | required (e.g. Web Development, Design, Marketing) |
| enrolledStudents | Number | default 0, ≥ 0 |

`createdAt` / `updatedAt` are added automatically (`timestamps: true`).

## Endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/api/courses` | Create a course (`Course.create`) → 201 |
| GET | `/api/courses` | List courses, optional `?category=Design` (`Course.find`) |
| GET | `/api/courses/:id` | Get one course (`Course.findById`) → 404 if missing |
| PUT | `/api/courses/:id` | Update a course (`Course.updateOne`, validators on) |
| PATCH | `/api/courses/:id/enroll` | Add one enrolled student (`$inc`) |
| DELETE | `/api/courses/:id` | Delete a course (`Course.deleteOne`) |

Invalid data or a malformed id returns **400**, a missing course returns **404**.

## Run

```bash
cd lab9
npm install
cp .env.example .env     # then put your MongoDB Atlas connection string in MONGO_URI
npm run seed             # optional: insert sample courses
npm start                # http://localhost:5000
```
