# Uptime Watch

Uptime Watch is a backend API that checks whether websites are running. You add a website's URL, and the server visits it on a schedule, saves the result in MongoDB, and lets you look at the history and the uptime percentage.

I built it as my project for the TechCrush Backend Engineering Track.

## The problem

Website owners often think their site is running when it is actually down. Uptime Watch keeps a record of regular checks, so the owner can see when a site was up and when it was down.

## How it works

1. You add a website URL with the API.
2. A scheduled job visits every saved URL with an HTTP request (using Node's built-in `fetch`).
3. After each visit, the server saves the time, whether the site answered well, the status code, and how long it took.
4. If the site does not answer at all, the server saves a failed check with the error, and has no status code.
5. You can ask the API for the recent checks of a site and its uptime percentage.

## Tools used

- Node.js with ES Modules
- Express.js
- MongoDB with Mongoose
- express-validator
- node-cron
- dotenv
- nodemon (development only)
- Postman (testing)
- Git and GitHub

## Requirements

- Node.js version 18 or higher
- MongoDB running on your computer (or a MongoDB Atlas connection string)

## Installation

```bash
git clone https://github.com/Emmanuel-Hub23/uptime-watch.git
cd uptime-watch
npm install
```

## Environment variables

Create a file called `.env` in the project root with these values:

```
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/uptime-watch
CHECK_CRON=*/5 * * * *
```

| Name | What it does |
|---|---|
| PORT | The port the server runs on |
| MONGODB_URI | The address of your MongoDB database |
| CHECK_CRON | How often the checks run. `*/5 * * * *` means every 5 minutes. `* * * * *` means every minute, which is useful for testing |

The `.env` file is listed in `.gitignore`, so it is not uploaded to GitHub.

## Running the project

```bash
npm run dev
```

This starts the server with nodemon, which restarts it when you save a file. To run it normally, use `npm start`.

When it works, the terminal shows `MongoDB connected` and `Server running on port 3000`. You can also open `http://localhost:3000/health` in a browser to see `{"status":"ok"}`.

## API endpoints

All routes start with `/api/v1`.

| Method | Endpoint | What it does |
|---|---|---|
| POST | `/sites` | Add a website to watch |
| GET | `/sites` | List all watched websites |
| DELETE | `/sites/:id` | Delete a website and its checks |
| POST | `/sites/:id/check` | Run a check on one website right now |
| GET | `/sites/:id/checks?limit=20` | Get the recent checks, newest first (limit 1 to 100) |
| GET | `/sites/:id/uptime` | Get the uptime percentage |

### Examples

**Add a site**

```
POST /api/v1/sites
Content-Type: application/json

{ "url": "https://example.com" }
```

Response (201):

```json
{
  "success": true,
  "data": {
    "_id": "6760f1c2a1b2c3d4e5f67890",
    "url": "https://example.com",
    "createdAt": "2026-12-13T10:00:00.000Z",
    "updatedAt": "2026-12-13T10:00:00.000Z"
  }
}
```

**Run a check now**

```
POST /api/v1/sites/6760f1c2a1b2c3d4e5f67890/check
```

Response (201):

```json
{
  "success": true,
  "data": {
    "site": "6760f1c2a1b2c3d4e5f67890",
    "ok": true,
    "statusCode": 200,
    "responseTimeMs": 184,
    "error": null,
    "checkedAt": "2026-12-13T10:05:00.000Z"
  }
}
```

For a site that does not answer, `ok` is `false`, `statusCode` is `null`, and `error` explains what went wrong.

**Get the history**

```
GET /api/v1/sites/6760f1c2a1b2c3d4e5f67890/checks?limit=5
```

**Get the uptime**

```
GET /api/v1/sites/6760f1c2a1b2c3d4e5f67890/uptime
```

Response (200):

```json
{
  "success": true,
  "data": { "total": 6, "up": 5, "uptimePercent": 83.33 }
}
```

The uptime is the number of successful checks divided by all checks, times 100. It is `null` if the site has no checks yet.

### Errors

Errors always come back in the same shape:

```json
{ "success": false, "message": "Site not found" }
```

| Status | When it happens |
|---|---|
| 400 | Bad input, such as an invalid URL, an invalid id, or a `limit` outside 1 to 100 |
| 404 | The site or the route does not exist |
| 409 | The URL is already being watched |
| 500 | Something went wrong on the server |

## Project structure

```
src/
  config/db.js                  database connection
  controllers/siteController.js the logic for each route
  jobs/scheduler.js             runs the checks on a schedule
  middleware/                   validation and error handling
  models/                       Site and Check schemas
  routes/siteRoutes.js          the routes
  services/checker.js           visits a website and saves the result
  app.js                        Express app setup
  server.js                     starts the server
```

## Testing

I tested every endpoint in Postman, including bad input such as an invalid URL, an invalid id and a limit that is too large. I also tested with a real site (`https://example.com`) and a site that does not exist, to confirm that failed checks are saved without crashing the server.

## Possible improvements

- Send an email alert when a site goes down
- User accounts, so each person sees only their own sites
- Swagger documentation

## Author

Built by Emmanuel Alinyoh-Dotun Sewanu.
Matric Number BAD/2026/TC-9/0018
GitHub:https://github.com/Emmanuel-Hub23/uptime-watch
