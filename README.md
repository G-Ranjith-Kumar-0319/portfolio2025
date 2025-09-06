# Portfolio Website with CMS

A modern, responsive portfolio website with a comprehensive Content Management System (CMS) and admin dashboard.

## 🚀 Features

### Frontend (Portfolio Website)
- **Modern Design**: Beautiful, responsive design with smooth animations
- **3D Background**: Interactive 3D background using Three.js
- **Smooth Scrolling**: Enhanced user experience with Lenis smooth scrolling
- **Animations**: Framer Motion animations throughout
- **Responsive**: Mobile-first design that works on all devices
- **Sections**: Hero, About, Skills, Experience, Projects, Contact

### Backend (CMS API)
- **RESTful API**: Complete REST API built with Express.js
- **Database**: MongoDB with Mongoose ODM
- **Authentication**: JWT-based authentication system
- **Security**: Helmet, CORS, rate limiting, input validation
- **Models**: Projects, Skills, Experience, About, Contact, Users
- **File Upload**: Cloudinary integration for media management

### Admin Dashboard
- **Modern UI**: Clean, intuitive admin interface
- **Authentication**: Secure login system
- **Dashboard**: Overview with statistics and recent activity
- **Content Management**: CRUD operations for all content types
- **Real-time Updates**: Live data synchronization
- **Responsive**: Works on desktop and mobile devices

## 📁 Project Structure

```
portfolio-website/
├── client/                 # Frontend React app
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/         # Page components
│   │   └── ...
│   └── package.json
├── server/                 # Backend Express API
│   ├── models/            # MongoDB models
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   └── server.js
├── admin/                 # Admin dashboard
│   ├── src/
│   │   ├── components/    # Admin components
│   │   ├── pages/         # Admin pages
│   │   ├── context/       # React context
│   │   └── services/      # API services
│   └── package.json
└── README.md
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <repository-url>
cd portfolio-website
```

### 2. Backend Setup (Server)

```bash
cd server
npm install
```

Create a `.env` file in the server directory:
```env
MONGODB_URI=mongodb://localhost:27017/portfolio_cms
JWT_SECRET=your-super-secret-jwt-key-here
PORT=5000
NODE_ENV=development
CLOUDINARY_CLOUD_NAME=your-cloud-name
CLOUDINARY_API_KEY=your-api-key
CLOUDINARY_API_SECRET=your-api-secret
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=admin123
CLIENT_URL=http://localhost:3000
```

Start the server:
```bash
npm run dev
```

The server will start on `http://localhost:5000`

### 3. Frontend Setup (Client)

```bash
cd client
npm install
```

Start the development server:
```bash
npm run dev
```

The client will start on `http://localhost:3000`

### 4. Admin Dashboard Setup

```bash
cd admin
npm install
```

Create a `.env` file in the admin directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the admin dashboard:
```bash
npm run dev
```

The admin dashboard will start on `http://localhost:3001`

## 🔐 Default Admin Credentials

- **Email**: admin@portfolio.com
- **Password**: admin123

**⚠️ Important**: Change these credentials in production!

## 📚 API Endpoints

### Authentication
- `POST /api/auth/login` - Login user
- `POST /api/auth/register` - Register user
- `GET /api/auth/me` - Get current user
- `POST /api/auth/refresh` - Refresh token

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (Admin)
- `PUT /api/projects/:id` - Update project (Admin)
- `DELETE /api/projects/:id` - Delete project (Admin)
- `PUT /api/projects/:id/toggle-featured` - Toggle featured (Admin)

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create skill (Admin)
- `PUT /api/skills/:id` - Update skill (Admin)
- `DELETE /api/skills/:id` - Delete skill (Admin)

### Experience
- `GET /api/experience` - Get all experience
- `POST /api/experience` - Create experience (Admin)
- `PUT /api/experience/:id` - Update experience (Admin)
- `DELETE /api/experience/:id` - Delete experience (Admin)

### About
- `GET /api/about` - Get about information
- `POST /api/about` - Create about (Admin)
- `PUT /api/about/:id` - Update about (Admin)
- `PUT /api/about/update-current` - Update current about (Admin)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all contacts (Admin)
- `PUT /api/contact/:id/status` - Update contact status (Admin)
- `DELETE /api/contact/:id` - Delete contact (Admin)
- `GET /api/contact/stats/summary` - Get contact statistics (Admin)

## 🎨 Customization

### Frontend Customization
1. Update content in the respective component files
2. Modify styles in styled-components
3. Add new sections by creating new components
4. Update the navigation in `Navbar.jsx`

### Backend Customization
1. Add new models in the `models/` directory
2. Create new routes in the `routes/` directory
3. Add validation rules in `middleware/validation.js`
4. Update authentication logic in `middleware/auth.js`

### Admin Customization
1. Add new pages in `src/pages/`
2. Create new components in `src/components/`
3. Add new API services in `src/services/api.js`
4. Update navigation in `src/components/Sidebar.jsx`

## 🚀 Deployment

### Backend Deployment
1. Set up MongoDB Atlas or use a cloud MongoDB service
2. Deploy to Heroku, Vercel, or your preferred platform
3. Set environment variables in your deployment platform
4. Update CORS settings for your domain

### Frontend Deployment
1. Build the project: `npm run build`
2. Deploy to Vercel, Netlify, or your preferred platform
3. Update API URLs in environment variables

### Admin Deployment
1. Build the project: `npm run build`
2. Deploy to Vercel, Netlify, or your preferred platform
3. Update API URLs in environment variables

## 🔧 Technologies Used

### Frontend
- React 19
- Vite
- Styled Components
- Framer Motion
- Three.js
- React Three Fiber
- Lenis (Smooth Scrolling)
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- Bcrypt
- Multer
- Cloudinary
- Express Validator
- Helmet
- CORS

### Admin Dashboard
- React 19
- Vite
- Styled Components
- Framer Motion
- React Router DOM
- Axios
- React Hook Form
- React Hot Toast
- React Icons

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

If you have any questions or need help, please open an issue or contact the developer.

---

**Built with ❤️ by Ranjith Kumar G**
