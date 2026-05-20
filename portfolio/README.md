# Full-Stack Personal Portfolio Website

This project is a complete beginner-friendly personal portfolio website built with:

- React.js for the frontend
- Node.js and Express.js for the backend
- MongoDB Atlas with Mongoose for the database

The portfolio includes a responsive single-page UI, dark and light theme support, animated hero text, API-powered projects, and a contact form that stores messages in MongoDB.

## Project Structure

```text
portfolio/
|-- client/
|   |-- public/
|   |-- src/
|   |   |-- assets/
|   |   |-- components/
|   |   |-- pages/
|   |   |-- services/
|   |   `-- styles/
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- data/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   `-- server.js
`-- README.md
```

## Features

- Responsive React portfolio UI
- Home, About, Skills, Projects, Contact, and Footer sections
- Animated typing effect on the home page
- REST APIs for projects and contacts
- MongoDB models using Mongoose
- Contact form validation with toast notifications
- Dark/light mode toggle
- Smooth scrolling and active navbar highlighting
- Glassmorphism styling with gradients and hover effects
- Sample seed data for projects
- Environment variable support for frontend and backend
- Deployment guidance for Vercel, Netlify, Render, and MongoDB Atlas

## Installation Commands

Run these commands from the `portfolio` folder:

```bash
npm install
npm install --prefix server
npm install --prefix client
```

You can also use:

```bash
npm run install-all
```

To run frontend and backend together from the root folder:

```bash
npm run dev
```

## Environment Variables

### Backend: `server/.env`

Copy `server/.env.example` to `server/.env` and update the values:

```env
PORT=5000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.mongodb.net/portfolioDB?retryWrites=true&w=majority
CLIENT_URL=http://localhost:3000
NODE_ENV=development
```

### Frontend: `client/.env`

Copy `client/.env.example` to `client/.env`:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_RESUME_URL=https://example.com/your-resume.pdf
```

## How to Run the Backend

```bash
cd server
npm install
npm run dev
```

Backend server URL:

```text
http://localhost:5000
```

## How to Run the Frontend

Open a new terminal:

```bash
cd client
npm install
npm start
```

Frontend URL:

```text
http://localhost:3000
```

## MongoDB Atlas Setup

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas).
2. Create a new cluster.
3. Create a database user with a username and password.
4. Open the "Network Access" section and allow your IP address.
5. Click "Connect" on your cluster.
6. Choose "Drivers" and copy the MongoDB connection string.
7. Paste the connection string into `server/.env` as `MONGODB_URI`.
8. Replace `<username>`, `<password>`, and database name with your real values.

Example:

```env
MONGODB_URI=mongodb+srv://portfolioUser:yourPassword@cluster0.mongodb.net/portfolioDB?retryWrites=true&w=majority
```

## API Endpoints

### Projects

- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get a single project
- `POST /api/projects` - Create a new project
- `PUT /api/projects/:id` - Update a project
- `DELETE /api/projects/:id` - Delete a project

### Contacts

- `POST /api/contacts` - Store a contact message
- `GET /api/contacts` - Get all contact messages

## Sample Dummy Data

The file `server/data/projects.js` contains sample portfolio project data.

To seed the database:

```bash
cd server
npm install
npm run seed
```

## Example API Request Bodies

### Create Project

```json
{
  "title": "My Portfolio Admin Panel",
  "description": "An admin panel to manage portfolio projects dynamically.",
  "technologies": ["React", "Node.js", "Express", "MongoDB"],
  "githubLink": "https://github.com/yourusername/portfolio-admin-panel",
  "liveLink": "https://portfolio-admin-panel.vercel.app",
  "image": "https://example.com/project-image.jpg"
}
```

### Create Contact Message

```json
{
  "name": "Alex Johnson",
  "email": "alex@example.com",
  "message": "I would like to discuss a freelance web development project."
}
```

## Deploy Frontend to Vercel or Netlify

1. Push the project to GitHub.
2. Connect the `client` folder to Vercel or Netlify.
3. Set the build command:

```bash
npm run build
```

4. Set the publish directory:

```text
build
```

5. Add frontend environment variables:

```env
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
REACT_APP_RESUME_URL=https://example.com/your-resume.pdf
```

## Deploy Backend to Render

1. Create a new Web Service in Render.
2. Point it to the `server` folder.
3. Set the build command:

```bash
npm install
```

4. Set the start command:

```bash
npm start
```

5. Add backend environment variables:

```env
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
CLIENT_URL=https://your-frontend-domain.vercel.app
NODE_ENV=production
```

## Optional Heroku Deployment

If you prefer Heroku:

1. Create a new app on Heroku.
2. Set config vars in the dashboard.
3. Deploy the `server` folder.
4. Update `CLIENT_URL` and `REACT_APP_API_URL` after deployment.

## Beginner Customization Tips

- Replace `Your Name Here` with your real name.
- Update the social media links in `client/src/App.js`.
- Replace the resume URL in `client/.env`.
- Edit the About section text in `client/src/App.js`.
- Add your own project records through the API or MongoDB.
- Replace sample project image URLs with your own hosted screenshots.

## Production Notes

- CORS is configured using `CLIENT_URL`.
- Errors are handled through centralized Express middleware.
- Form submissions are validated on the frontend and backend.
- MongoDB is connected using environment variables only.
- Components and backend files are separated for maintainability.
