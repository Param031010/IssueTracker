# Issue Tracker

A full-stack MERN (MongoDB, Express, React, Node.js) Issue Tracker application with a beautiful modern UI.

## Features

- ✨ Create, Read, Update, and Delete issues
- 🎨 Modern, beautiful UI with gradient colors
- 🔍 Filter issues by status (All, New, In Progress, Closed)
- 📊 Track issue details: Title, Owner, Status, Effort, Due Date
- 💾 MongoDB database integration
- ⚡ Real-time updates

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS
- Lucide React Icons

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or Atlas)

### Setup

1. Clone the repository
```bash
git clone https://github.com/Param031010/IssueTracker.git
cd IssueTracker
```

2. Install server dependencies
```bash
cd server
npm install
```

3. Install client dependencies
```bash
cd ../client
npm install
```

4. Configure environment variables
Create a `.env` file in the `server` directory:
```
MONGODB_URI=mongodb://localhost:27017/issuetracker
PORT=5000
```

5. Start the backend server
```bash
cd server
npm run dev
```

6. Start the frontend
```bash
cd client
npm run dev
```

7. Open your browser and navigate to `http://localhost:5173`

## API Endpoints

- `GET /api/issues` - Fetch all issues
- `POST /api/issues` - Create a new issue
- `PUT /api/issues/:id` - Update an issue
- `DELETE /api/issues/:id` - Delete an issue
- `GET /api/health` - Health check

## Screenshots

![Issue Tracker](screenshot.png)

## License

MIT

## Author

Param031010
