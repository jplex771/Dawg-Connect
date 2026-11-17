# Weekly Status Report

**Project Name:** DawgConnect  
**Group Name:** console.log(groupName)  
**Project Manager:** David Uzor  


---

## Group Selfie
Upload image to `/images/` and link it below:

![Group Photo](../images/GroupPhoto.png)

---
## Progress Summary - **Week #1:**  Monday, October 12th -  Sunday, October 18th

** What we completed this week:**  
- Chose our project: **DawgConnect**, a class forum where UGA students can share course advice, post questions, and share study resources (guides, videos, mini-courses)
- Assigned team roles: David Uzor (Project Manager), Om Inamdar (Submissions Leader), Michael Risher (GitHub Captain), and Jean-Pierre de la Reza (Communication Leader)
- Discussed the basic requirements for the app:
  - Sign up / log in, with routes like the dashboard and post creation protected for logged-in users
  - Create, edit, and delete posts and resources (CRUD), each tagged with a course and topic
  - Browse and filter posts by course or topic (e.g. CSCI 4300, Web Development, AI / ML)
  - Tech stack: React + Next.js (App Router), Next.js API routes, MongoDB + Mongoose, and NextAuth.js
- Updated the UI mockups for the splash page, the non-authenticated and authenticated views, and the add/edit post form (see `design/mockups.md`)
- Set up the GitHub repo, the README with team info, and the group photo

** Issues / blockers encountered:**  
- Deciding which mockup features are core for the first version and which are stretch goals (e.g. day streaks, notifications, following users, file uploads)
- No major technical blockers yet, since coding has not started

** Goals for next week:**  
- Set up the Next.js project and folder structure (`components`, `models`, API routes)
- Set up MongoDB and create the first Mongoose models (User, Post)
- Start building the splash page and navigation bar from the mockups
- Begin setting up authentication with NextAuth.js
- Fill in the README sections for API endpoints, database models, and client routes

---

## Progress Summary - **Week #2:**  Monday, October 19th -  Sunday, October 25th

** What we completed this week:**  
- We completed the initial UI design 
- We split up work and everybody did there role

** Issues / blockers encountered:**  
-  We started really late 
-  

** Goals for next week:**  
-  Tweak some changes regarding sign in/create account errors we saw 
-  Modify nav bar for authentication

---

## Progress Summary - **Week #3:**  Monday, October 26th -  Sunday, November 1st

** What we completed this week:**  
- Connected the project to MongoDB
- Started planning the backend: what data we need to store (users and posts) and which API routes the app will need
- Fixed the login button bug in the navbar

** Issues / blockers encountered:**  
- Deciding how to structure our data (what fields each user and post needs) before building the models
- The app still uses a fake login switch and sample posts, so the frontend isn't connected to the database yet

** Goals for next week:**  
- Create the Mongoose models for users and posts
- Build API routes to create and fetch posts, and load posts from MongoDB instead of the sample data
- Start setting up real authentication

---

## Progress Summary - **Week #4:**  Monday, November 2nd -  Sunday, November 8th

** What we completed this week:**  
- Created the Mongoose models for users and posts (each post stores the user who made it)
- Built the posts API: create, view, edit, and delete posts, with checks so only the owner can edit or delete their post
- Built the users API: create, view, edit, and delete users, with passwords hashed using bcrypt
- Connected the create post form and home page to the database, so posts now load from MongoDB instead of the sample data
- Removed the fake login logic, reorganized the page routes, and added a 404 page and a starting post details page

** Issues / blockers encountered:**  
- We ended up with two different user models and had to merge down to one
- Real login isn't connected yet, so the posts API uses a placeholder user for now
- The post details page breaks the production build (`npm run build`) and needs to be fixed

** Goals for next week:**  
- Set up real authentication with NextAuth and tie posts to the logged-in user
- Finish the post details page and add editing and deleting posts from the UI
- Fix the build error and test the full app end to end
- Update the README with our API endpoints and models, then plan the video and presentation

---

## Progress Summary - **Final Week:**  Monday, November 9th -  Sunday, November 15th

** What we completed this week:**  
- Created the PostDetails page with edit and delete logic.
- Edit and delete post functionality is only accessible to the author of the post.
- Implemented authentication logic for functional user sign in which creates a user session cookie. The cookie is deleted on log out.
- Refactored the navbar to show a welcome message to indicate that the user is signed in.
- A general button component was created and used to replace many of the buttons for consistancy and versitility.
- YouTube Data API was connected, and a video search function was added to the createPost page allowing one video to be attached to each post. Video data (if present) is stored in the post information, and is present in the post and post details page.


** Issues / blockers encountered:**  
-  We had a bug with the home button visibility and had to refactor the logic method.
- Experienced authentication and session-management issues that required additional testing and debugging.
- Encountered Git merge conflicts and synchronization issues while multiple team members were contributing to the same repository.
- Needed additional testing to ensure post editing, deletion, and voting functionality worked correctly with authenticated users.

** Video preparation plans:**  
-  Prepare a demonstration of the application's main features, including registration, login, creating posts, editing posts, and voting.
- Demonstrate the YouTube video search integration and show how an attached video appears within a post.
- Verify that all major features work correctly before recording the final demonstration.
- Ensure the demonstration follows the required project rubric.

** Presentation preparation plans:**  
-  Finalize and review the README documentation.
- Verify that the application runs correctly and that MongoDB collections contain the expected data.
- Prepare a demonstration of the application starting as an unauthenticated user and progressing through the authentication process.
- Demonstrate responsive design by resizing the application between desktop and mobile layouts.
- Assign presentation responsibilities and ensure each team member understands the features being demonstrated.
- Perform a final review of the application to identify and resolve any remaining bugs.
-  
---

