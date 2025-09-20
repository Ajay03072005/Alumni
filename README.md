# Alumni Association Platform

A comprehensive full-stack platform for college alumni associations, built with React and Node.js.

## Features

### Core Features
- **User Authentication & Authorization**: Secure registration and login for alumni, students, and administrators
- **Alumni Directory**: Searchable directory with profile management and networking capabilities
- **Event Management**: Create, manage, and register for alumni events and reunions
- **Job Board**: Post and browse career opportunities within the alumni network
- **Messaging System**: Real-time communication between alumni members
- **Admin Dashboard**: Comprehensive administration panel for managing the platform

### Additional Features
- **Profile Management**: Detailed alumni profiles with education, career, and contact information
- **Search & Filtering**: Advanced search capabilities across alumni directory
- **Notifications**: Real-time notifications for events, messages, and platform updates
- **File Upload**: Profile pictures and document sharing capabilities
- **Mobile Responsive**: Fully responsive design for all devices

## Technology Stack

### Frontend
- **React 18** (JavaScript, not TypeScript)
- **Material-UI (MUI)** for component library
- **React Router** for navigation
- **Axios** for API communication
- **Socket.io Client** for real-time features

### Backend
- **Node.js** with **Express.js**
- **MySQL** for database
- **JWT** for authentication
- **Socket.io** for real-time communication
- **Cloudinary** for file storage
- **Nodemailer** for email notifications

## Project Structure

```
├── frontend/                 # React application
│   ├── public/              # Public assets
│   ├── src/
│   │   ├── components/      # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── hooks/          # Custom React hooks
│   │   ├── context/        # React context providers
│   │   └── utils/          # Utility functions
│   └── package.json
├── backend/                 # Node.js API server
│   ├── src/
│   │   ├── controllers/    # Route controllers
│   │   ├── models/         # Database models
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Express middleware
│   │   ├── config/         # Configuration files
│   │   ├── services/       # Business logic
│   │   └── utils/          # Utility functions
│   ├── package.json
│   └── tsconfig.json
├── database/               # Database schemas and migrations
└── docs/                  # Documentation
```

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd Alumini
   ```

2. **Install Frontend Dependencies**
   ```bash
   cd frontend
   npm install
   ```

3. **Install Backend Dependencies**
   ```bash
   cd ../backend
   npm install
   ```

4. **Database Setup**
   - Create a PostgreSQL database named `alumni_association_db`
   - Update database credentials in `.env` file

5. **Environment Configuration**
   ```bash
   cd backend
   cp .env.example .env
   # Edit .env file with your configuration
   ```

6. **Start Development Servers**
   
   **Backend (Terminal 1):**
   ```bash
   cd backend
   npm run dev
   ```
   
   **Frontend (Terminal 2):**
   ```bash
   cd frontend
   npm start
   ```

### Environment Variables

Copy `.env.example` to `.env` in the backend directory and configure:

- **Database**: PostgreSQL connection details
- **JWT**: Secret key for authentication
- **Email**: SMTP configuration for notifications
- **Cloudinary**: For file upload functionality
- **Redis**: For session management (optional)

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/me` - Get current user

### Users
- `GET /api/users` - Get all users (with filters)
- `GET /api/users/:id` - Get user by ID
- `PUT /api/users/:id` - Update user profile
- `DELETE /api/users/:id` - Delete user account

### Events
- `GET /api/events` - Get all events
- `POST /api/events` - Create new event
- `GET /api/events/:id` - Get event by ID
- `PUT /api/events/:id` - Update event
- `DELETE /api/events/:id` - Delete event
- `POST /api/events/:id/register` - Register for event

### Jobs
- `GET /api/jobs` - Get all job postings
- `POST /api/jobs` - Create job posting
- `GET /api/jobs/:id` - Get job by ID
- `PUT /api/jobs/:id` - Update job posting
- `DELETE /api/jobs/:id` - Delete job posting

### Messages
- `GET /api/messages` - Get user messages
- `POST /api/messages` - Send new message
- `GET /api/messages/:id` - Get message by ID
- `PUT /api/messages/:id` - Mark message as read

## Development Guidelines

### Frontend (React)
- Use functional components with React Hooks
- Implement proper error handling and loading states
- Follow Material-UI design patterns
- Use React Context for global state management
- Implement proper form validation

### Backend (Node.js + TypeScript)
- Follow RESTful API conventions
- Implement proper error handling middleware
- Use TypeScript for type safety
- Validate all input data
- Implement proper authentication and authorization
- Use environment variables for configuration

### Database
- Use PostgreSQL with proper indexing
- Implement database migrations
- Follow proper normalization principles
- Use parameterized queries to prevent SQL injection

## Testing

### Frontend Testing
```bash
cd frontend
npm test
```

### Backend Testing
```bash
cd backend
npm test
```

## Deployment

### Frontend Deployment
```bash
cd frontend
npm run build
# Deploy build folder to your hosting service
```

### Backend Deployment
```bash
cd backend
npm run build
npm start
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/new-feature`)
3. Commit your changes (`git commit -am 'Add new feature'`)
4. Push to the branch (`git push origin feature/new-feature`)
5. Create a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For support and questions, please contact [admin@yourinstitution.edu](mailto:admin@yourinstitution.edu)