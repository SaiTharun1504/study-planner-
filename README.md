# StudyFlow - Modern React Study Planner

A beautiful, fully animated study planning application built with **React** and **Vite** using CSS animations and modern web techniques. Perfect for managing daily study tasks, tracking progress, and staying focused on academic goals.

![React](https://img.shields.io/badge/React-18.3-blue?logo=react)
![Vite](https://img.shields.io/badge/Vite-5.4-purple?logo=vite)
![Framer Motion](https://img.shields.io/badge/Framer%20Motion-11.0-black?logo=framer) <!-- This line will be removed -->

## ✨ Features

### Core Features
- ✅ **Create, Edit, Delete Tasks** - Manage study tasks effortlessly
- 🔍 **Search & Filter** - Find tasks by title, subject, or status
- 📊 **Progress Tracking** - Visualize study progress with animated stats
- 🎯 **Priority Management** - Set high/medium/low priorities
- 📅 **Due Dates** - Track deadlines for each task
- 🔐 **Authentication** - Secure login and registration
- 💾 **Auto-Save** - All data persists in localStorage
- 👤 **User Profiles** - Personal dashboards for each user

### Animation & Design Features
- 🎨 **Glassmorphism Design** - Modern frosted glass effect UI
- ✨ **Smooth Animations** - Page transitions, card hover effects, button interactions
- 🌈 **Gradient Backgrounds** - Beautiful color schemes
- 📱 **Fully Responsive** - Desktop, tablet, and mobile optimized
- 🎭 **Loading States** - Skeleton screens and animated loaders
- 🔔 **Toast Notifications** - Smooth notification animations
- 🎪 **Hero Sections** - Eye-catching animated landing page

## 🚀 Tech Stack

- **Frontend Framework**: React 18.3
- **Build Tool**: Vite 5.4
- **Animations**: CSS animations & transitions
- **Routing**: React Router DOM 6.18
- **UUID Generation**: UUID 9.0
- **CSS**: Modern CSS with animations and gradients
- **Font**: Poppins, Inter (Google Fonts)

## 📂 Project Structure

```
src/
├── components/           # Reusable UI components
│   ├── Navbar.jsx       # Top navigation bar
│   ├── Sidebar.jsx      # Side navigation with links
│   ├── TaskCard.jsx     # Individual task component
│   ├── TaskFormModal.jsx # Task creation/edit modal
│   ├── Toast.jsx        # Notification toasts
│   ├── LoadingSpinner.jsx # Loading state animation
│   └── Skeleton.jsx     # Loading skeletons
├── pages/               # Route pages
│   ├── Home.jsx         # Landing page
│   ├── Login.jsx        # Login page
│   ├── Register.jsx     # Registration page
│   ├── Dashboard.jsx    # Main dashboard
│   ├── Tasks.jsx        # Tasks management page
│   ├── Profile.jsx      # User profile page
│   ├── About.jsx        # About page
│   └── NotFound.jsx     # 404 page
├── context/             # React Context
│   └── AuthContext.jsx  # Authentication context
├── routes/              # Route components
│   └── ProtectedRoute.jsx # Protected route wrapper
├── utils/               # Utility functions
│   └── storage.js       # localStorage helpers
├── styles/              # CSS files
│   └── modern.css       # Main stylesheet
├── App.jsx              # Main app component
└── main.jsx             # React entry point
```

## 🎯 Getting Started

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. **Clone or navigate to the project folder**
   ```bash
   cd project-react
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   - Visit the URL shown in terminal (usually `http://localhost:5173`)

### Build for Production
```bash
npm run build
```

Output will be in the `dist/` folder.

## 🎨 Design Highlights

### Color Palette
- **Primary**: Indigo (#6366f1)
- **Secondary**: Purple (#8b5cf6)
- **Accent**: Cyan (#06b6d4)
- **Success**: Green (#10b981)
- **Danger**: Red (#ef4444)
- **Background**: Dark Navy (#0f172a to #0a0f1f)

### Animations
- **Page Transitions**: Smooth fade and slide animations
- **Card Hover Effects**: Lift on hover with shadow enhancement
- **Button Interactions**: Scale and transform feedback
- **Loading States**: Animated spinners and skeleton screens
- **Modal Animations**: Smooth open/close with scale transitions
- **Progress Bars**: Animated fill transitions

## 📊 Usage

### Register & Login
1. Click "Get Started" or "Register" on the home page
2. Enter name, email, and password
3. Submit to create account
4. Use same credentials to login

### Add a Task
1. Click "➕ Add Task" button
2. Fill task details (title, subject, description, due date, priority)
3. Click "Create task"
4. Task appears in your list with animation

### Manage Tasks
- **Edit**: Click "Edit" button on any task
- **Complete**: Click "✓ Done" to mark as complete
- **Delete**: Click "✕" to remove task
- **Search**: Use search bar to find tasks
- **Filter**: Filter by All/Completed/Pending

### Track Progress
- View dashboard for animated statistics
- See completion percentage and progress bars
- Check recent tasks on dashboard

## 💾 Data Storage

- All data stored in browser's localStorage
- Each user gets separate data storage
- No server required
- Data persists after page refresh
- Clear browser cache to reset data

## 🔐 Authentication

- **Frontend-only** authentication
- Simple email/password system
- User data stored in localStorage
- No external API required
- Per-user task isolation

## 📱 Responsive Design

- **Desktop**: Full sidebar navigation
- **Tablet**: Adapted layout with optimized spacing
- **Mobile**: Horizontal scrolling sidebar, simplified forms
- Touch-friendly buttons and inputs
- Flexible grid layouts

## 🎓 React Concepts Used

✅ Functional Components  
✅ Hooks (useState, useEffect, useContext, useMemo)  
✅ Props & Destructuring  
✅ Conditional Rendering  
✅ Lists and Keys  
✅ Event Handling  
✅ Controlled Forms  
✅ Context API  
✅ Custom Hooks  
✅ Protected Routes  
✅ State Management  
✅ localStorage Persistence  

## 🛣️ Routing

- `/` - Home page
- `/register` - Registration
- `/login` - Login
- `/dashboard` - Dashboard (protected)
- `/tasks` - Task management (protected)
- `/profile` - User profile (protected)
- `/about` - About page
- `*` - 404 Not Found

## 🎬 Page Features

### Home Page
- Hero section with CTA
- Feature cards
- Animated layout

### Dashboard
- Statistics cards (total, completed, pending, high priority)
- Animated progress bar
- Recent tasks preview
- Study tips

### Tasks Page
- Task list with search
- Filter by status
- Task statistics
- Add/Edit/Delete functionality
- Empty state UI

### Profile Page
- User information
- Study statistics
- Study tips and recommendations

## 🌟 Best Practices Implemented

✨ Responsive Design  
✨ Performance Optimized  
✨ Accessible UI  
✨ Clean Code Structure  
✨ Reusable Components  
✨ Smooth Animations  
✨ Error Handling  
✨ User Feedback (Toasts)  
✨ Loading States  
✨ State Management  

## 📝 Notes for Presentation

- Perfect portfolio project for college/university
- Demonstrates modern React development
- Uses CSS animations and transitions for effects
- Clean, professional UI/UX design
- Fully functional without backend
- Easy to explain and present

## 🤝 Contributing

This is a student project. Feel free to fork and modify for learning purposes.

## 📄 License

Open source - Use freely for educational purposes.

## 🙋 Support

For issues or questions about the project, refer to the code comments or React documentation.

---

**Made with ❤️ for students who want to stay organized and focused.**

Happy studying! 📚✨

