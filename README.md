# Class Forum -- Dawg Connect

##  Overview

This repository represents the culminating project for CSCI 4300 – Web Programming at UGA.  
Our team collaboratively designed, developed, and deployed this full-stack web application using React + Next.js, Node.js and MongoDB. 

---

## Our Team - console.log(groupName)

| Member Name            | GitHub Username      | Role          |
|------------------------|----------------------|---------------|
| Om Inamdar             | OmInamdar1           | Submissions Leader |
| David Uzor             | Duzor12              | Project Manager    |
| Michael Risher         | Heliolighte          | GitHub Captain     |
| Jean-Pierre de la Reza | jplex771             | Communication Leader|

---

## Project Features (Example)

- User Authentication — Login and sign-up pages for user access.
- Dynamic Navigation — Navigation links for accessing different sections of the application.
- Home Feed — Displays posts from the application's post data.
- Create Posts — Provides a form for users to create new posts.
- Authentication-Based UI — Adjusts certain interface elements based on the user's authentication status.
- Client-Side Routing — Uses Next.js App Router to navigate between application pages.
- Reusable Components — Shared components for navigation, forms, and other interface elements.

---

## Repository Structure

```
│── {project-name}
│   └── src
│       └── app - App Router pages & API routes
│            └──   components → list components
│            └──   models → Mongoose schemas / MongoDB models
│── design - mockups.md 
│── images - mockup images, etc.
└── status - WEEKLY_STATUS.md

```

---

## Tech Stack

| Layer             | Technology                                   |
|-------------------|----------------------------------------------|
| Frontend          | React + Next.js (App Router)                 |
| Backend           | Next.js API Routes / Node.js                 |
| Database          | MongoDB + Mongoose                           |
| Styling           | Tailwind CSS ?? / Custom CSS Modules ??      |
| Authentication    | NextAuth.js                                  |

---

## Run the development server

```
npm run dev
```

The project should now be running at:
    http://localhost:3000

## API Endpoints (Examples – update as you build)

| Method      | Endpoint             | Description            |
| ----------- | -------------------- | ---------------------- |
| GET         | /api/items           | Fetch all items        |
| POST        | /api/items           | Create a new item      |
| GET         | /api/items/[id]      | Get item by ID         |
| PUT         | /api/items/[id]      | Update item by ID      |
| DELETE      | /api/items/[id]      | Delete item by ID 
| ...         | ...                  | ... 
| ...         | ...                  | ...                    |

## Database Models (example)
User
| Field    | Type   | Description     |
| -------- | ------ | --------------- |
| name     | String | Full name       |
| email    | String | Unique email    |
| role     | String | admin/user/etc. |
| password | String | Hashed password |

## Client Routes (example)
| Route         | Description       |
| ------------- | ----------------- |
| `/`           | Splash Page |
| `/home`       | Home Page  |
| `/home/create`| Create Post Page |
| `/create`     | Create Page |
| `/authorize/login`| Login Page |
| `/authorize/join` | Join Page |
## Future Improvements
- what would you like to do next?

## Acknowledgements
- kudos to ....
- Jean-Pierre
- Michael
- Om
- David
