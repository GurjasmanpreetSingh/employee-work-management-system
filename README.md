# Employee Work Management System (EWMS)

A modern, responsive employee and project management application built with React. EWMS provides a centralized workspace for managing projects, organizing tasks, tracking progress, managing team members, and monitoring productivity through analytics.

## 🚀 Features

### 1. Authentication
- Login and signup interfaces.
- Protected routes.
- Simulated user authentication.
- Session persistence using LocalStorage.

### 2. Dashboard
- Overview of projects and tasks.
- Dynamic statistics.
- Project progress tracking.
- Recent activity.
- Upcoming tasks.

### 3. Project Management
- Create, view, update, and delete projects.
- Track project progress.
- Search and filter projects.
- Persistent project data.

### 4. Task Management
- Create, edit, and delete tasks.
- Drag-and-drop task management.
- Task statuses:
  - To Do
  - In Progress
  - In Review
  - Done
- Priority management.
- Task search and filtering.
- Overdue task tracking.
- Detailed task view.

### 5. Calendar
- Monthly calendar navigation.
- Display tasks according to due dates.
- High-priority task indicators.
- View task details.

### 6. Team Management
- Add, edit, and delete team members.
- Search team members.
- Manage team information.

### 7. Reports & Analytics
- Interactive charts and visual reports.
- Task status distribution.
- Project progress analysis.
- Task priority distribution.

### 8. Notifications
- Automatic notifications for task activities.
- Project activity notifications.
- Team member activity notifications.
- Mark notifications as read.
- Mark all as read.
- Delete individual notifications or clear all.

### 9. Settings & Customization
- Profile settings.
- Workspace customization.
- Dark and light themes.
- Persistent user preferences.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| React Router DOM | Client-side routing |
| Context API | Global state management |
| LocalStorage | Client-side data persistence |
| CSS3 | Styling and responsive design |
| Lucide React | Icons |
| @dnd-kit | Drag-and-drop functionality |
| Recharts | Data visualization |

## 📁 Project Structure

```text
EWMS/
│
├── public/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
│
├── index.html
├── package.json
├── package-lock.json
├── .gitignore
└── README.md
```

## ⚙️ Installation & Setup

Follow these steps to run EWMS locally.

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Navigate to the project directory**

```bash
cd EWMS
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🏗️ Production Build

To generate an optimized production build:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## 💾 Data Storage

EWMS currently uses browser LocalStorage for data persistence.

- Projects
- Tasks
- Team members
- Notifications
- User session
- Theme and workspace preferences

**Note:** This version is a frontend-focused application. Authentication is simulated, and data is stored locally in the browser. It does not currently use a backend API or shared database. A backend and proper authentication system can be integrated in a future version.

## 📸 Screenshots

Add your application screenshots in a `screenshots/` folder and update the image paths below.

```markdown
![Dashboard](screenshots/dashboard.png)
![Projects](screenshots/projects.png)
![Task Board](screenshots/task-board.png)
![Calendar](screenshots/calendar.png)
![Reports](screenshots/reports.png)
```

## 🔮 Future Improvements

- Backend integration using Node.js and Express.js.
- MongoDB database integration.
- Secure authentication and authorization.
- Role-based access control.
- Real-time team collaboration.
- Cloud-based file storage.
- Email notifications.
- Deployment with a production backend.

## 👨‍💻 Developer

**Your Name**

B.Tech Computer Science Graduate

Interested in Frontend Development, React.js, and Full Stack Development.

## 📄 License

This project is developed for educational and portfolio purposes. You may add an MIT License if you wish to distribute it under that license.