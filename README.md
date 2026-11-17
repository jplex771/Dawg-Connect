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


## Project Features

- User Authentication — Login and sign-up pages that allow users to create accounts and securely access the application.
- Dynamic Navigation — Navigation links that allow users to access different sections of DawgConnect.
- Home Feed — Displays posts from the application's database for students to browse and interact with.
- Create Posts — Provides a form for authenticated users to create and share new posts.
- Upvote and Downvote System — Allows users to upvote or downvote posts and change or remove their votes.
- YouTube API Integration — Integrates the YouTube Data API to search for educational videos and additional learning resources.
- Authentication-Based UI— Adjusts interface elements and available functionality based on the user's authentication status.
- Individual Post Pages — Allows users to view individual posts and their associated information.
- MongoDB Database Integration — Stores and manages user accounts, posts, and voting information.
- Client-Side Routing — Uses the Next.js App Router to navigate between application pages.
- Responsive Design — Adapts the application's layout to different screen sizes, including desktop and mobile devices.
- Reusable Components — Uses shared components for navigation, forms, posts, and other interface elements.

---

## Repository Structure

```
.
├── dawgconnect-app
│   ├── AGENTS.md
│   ├── config
│   │   └── mongodb.ts
│   ├── dawgconnect-src.zip
│   ├── eslint.config.mjs
│   ├── next-env.d.ts
│   ├── next.config.ts
│   ├── package-lock.json
│   ├── package.json
│   ├── public
│   │   ├── file.svg
│   │   ├── globe.svg
│   │   ├── images
│   │   │   ├── DC-logo-v1.png
│   │   │   ├── DC-splashPic-placeholder.png
│   │   │   └── posts
│   │   │       ├── linear-algebra.svg
│   │   │       ├── movie-recommender.svg
│   │   │       └── web-programming.svg
│   │   ├── next.svg
│   │   ├── vercel.svg
│   │   └── window.svg
│   ├── README.md
│   ├── src
│   │   ├── app
│   │   │   ├── actions
│   │   │   │   └── index.ts
│   │   │   ├── api
│   │   │   │   ├── auth
│   │   │   │   │   └── [...nextauth]
│   │   │   │   │       └── route.ts
│   │   │   │   ├── posts
│   │   │   │   │   ├── [id]
│   │   │   │   │   │   ├── route.ts
│   │   │   │   │   │   └── vote
│   │   │   │   │   │       └── route.ts
│   │   │   │   │   └── route.ts
│   │   │   │   ├── users
│   │   │   │   │   ├── [id]
│   │   │   │   │   │   └── route.ts
│   │   │   │   │   ├── route.ts
│   │   │   │   │   └── signup
│   │   │   │   │       └── route.ts
│   │   │   │   └── youtube
│   │   │   │       └── search
│   │   │   │           └── route.ts
│   │   │   ├── components
│   │   │   │   ├── addPostForm.tsx
│   │   │   │   ├── archRunner.tsx
│   │   │   │   ├── button.tsx
│   │   │   │   ├── card.tsx
│   │   │   │   ├── editPostForm.tsx
│   │   │   │   ├── loginButton.tsx
│   │   │   │   ├── nav.tsx
│   │   │   │   ├── post.tsx
│   │   │   │   ├── postButton.tsx
│   │   │   │   ├── postVoting.tsx
│   │   │   │   └── videoPicker.tsx
│   │   │   ├── context
│   │   │   │   └── session-provider.tsx
│   │   │   ├── favicon.ico
│   │   │   ├── globals.css
│   │   │   ├── layout.tsx
│   │   │   ├── lib
│   │   │   │   ├── apiErrors.ts
│   │   │   │   ├── currentUser.ts
│   │   │   │   ├── postUtilities.ts
│   │   │   │   ├── postValidation.ts
│   │   │   │   ├── postVideo.ts
│   │   │   │   └── youtube.ts
│   │   │   ├── models
│   │   │   │   ├── itemSchema.ts
│   │   │   │   ├── postSchema.ts
│   │   │   │   ├── userSchema.ts
│   │   │   │   └── voteSchema.ts
│   │   │   ├── not-found.tsx
│   │   │   ├── page.tsx
│   │   │   └── pages
│   │   │       ├── authorize
│   │   │       │   ├── join
│   │   │       │   │   └── page.tsx
│   │   │       │   └── login
│   │   │       │       └── page.tsx
│   │   │       ├── home
│   │   │       │   ├── create
│   │   │       │   │   └── page.tsx
│   │   │       │   └── page.tsx
│   │   │       └── postDetails
│   │   │           └── [id]
│   │   │               ├── edit
│   │   │               │   └── page.tsx
│   │   │               └── page.tsx
│   │   ├── auth.config.ts
│   │   ├── auth.ts
│   │   └── proxy.ts
│   ├── src-submission.zip
│   ├── tsconfig.json
│   └── tsconfig.tsbuildinfo
├── design
│   └── mockups.md
├── images
│   ├── Authorized.png
│   ├── GroupPhoto.jpeg
│   ├── GroupPhoto.png
│   ├── Splash.png
│   ├── Subject.png
│   └── Unauth.png
├── package-lock.json
├── README.md
└── status
    └── WEEKLY_STATUS.md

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

## API Endpoints

| Method      | Endpoint             | Description            |
| ----------- | -------------------- | ---------------------- |
| GET         | /api/posts           | Retrieves all posts.    |
| POST        | /api/posts           | Creates a new post.      |
| GET         | /api/posts/[id]      | Retrieves a specific post by ID.         |
| PUT/PATCH   | /api/posts/[id]      | Updates an existing post.     |
| DELETE      | /api/items/[id]      | Deletes a post.      |
| GET         | /api/posts/[id]/vote |  Retrieves upvote and downvote counts and the current user's vote.                   |
| POST        | /api/posts/[id]/vote | Creates, changes, or removes a user's vote.                    |
| GET         | /api/users           | Retrieves user information.                    |
| POST        | /api/users           | Handles user-related creation requests.                    |
| POST        | /api/users/signup    | Registers a new user account.                    |
| GET         | /api/users/[id]      | Retrieves a user by ID.                    |
| PUT/PATCH   | /api/users/[id]      | Updates user information.                    |
| Delete      | /api/users/[id]      | Deletes a user by ID.                    |
| GET/POST    | /api/auth/[...nextauth]| Handles authentication through NextAuth.                    |
| GET         | /api/youtube/search  | Searches YouTube for videos using the YouTube API.                    |
        


## Database Models
Post
| Field    | Type   | Description     |
| -------- | ------ | --------------- |
| author     | String | Username of the user who created the post       |
| title    | String | Title of the post   |
| course     | String | UGA course associated with the post |
| description | String | Details and content of the post |
| video | String | Associated video information |

Vote
| Field    | Type   | Description     |
| -------- | ------ | --------------- |
| postId     | String | ID of the post being voted on       |
| username    | String | Username of the user submitting the vote    |
| value     | String | Vote value (1 for upvote, -1 for downvote) |

## Client Routes
| Route         | Description       |
| ------------- | ----------------- |
| `/`           | Splash Page |
| `/home`       | Home Page  |
| `/home/create`| Create Post Page |
| `/create`     | Create Page |
| `/authorize/login`| Login Page |
| `/authorize/join` | Join Page |
| `/home`           | Authenticated user dashboard |

## Future Improvements
- Implement a commenting system for posts to encourage student discussions.
- Add notifications for replies and interactions.
- Improve the user profile system with additional customization.
- Improve overall application performance and user experience.
- Throughout this project, our team was able to build DawgConnect into a working platform where UGA students can create posts, interact with other students, and share information. We worked on features such as user login and signup, creating and managing posts, and upvoting and downvoting posts. One of the biggest challenges was getting everything to work together, especially connecting the frontend to the database and making sure authentication and different features worked properly. We also ran into some issues with debugging, GitHub, and making sure changes made by different team members didn't interfere with each other. Although these problems took some time to figure out, we were able to work through them and get the application running as intended. If we continued working on DawgConnect, we would like to add more features, improve the overall design, and give students more ways to communicate and interact with each other.

## Acknowledgements
- kudos to ....
- Jean-Pierre
- Michael
- Om
- David
