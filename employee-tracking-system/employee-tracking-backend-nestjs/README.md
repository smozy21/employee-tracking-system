# Employee Tracking Backend - NestJS

A robust backend API for employee time tracking with geofencing capabilities, built with NestJS, TypeScript, PostgreSQL, and PostGIS.

## 🚀 Features

- **Authentication & Authorization**: JWT-based auth with role-based access control (Admin, Manager, Employee)
- **Employee Management**: Complete CRUD operations with search, filter, and pagination
- **Geofencing**: PostGIS-powered spatial queries for location-based tracking
- **Clock In/Out**: Automatic validation against geofences with GPS accuracy filtering
- **Location Tracking**: Batch location updates with background monitoring
- **Notifications**: Firebase Cloud Messaging integration for push notifications
- **Reporting**: Attendance reports with CSV/Excel export
- **Real-time Updates**: WebSocket support for live data
- **API Documentation**: Interactive Swagger/OpenAPI documentation
- **Timezone Support**: Configured for Asia/Dubai timezone

## 📋 Prerequisites

- Node.js 20.x or higher
- Docker & Docker Compose
- PostgreSQL 15+ with PostGIS extension
- Firebase project (for push notifications)

## 🛠️ Installation

### 1. Clone the repository

```powershell
git clone <repository-url>
cd employee-tracking-backend-nestjs
```

### 2. Install dependencies

```powershell
npm install
```

### 3. Environment Configuration

Copy the example environment file and configure it:

```powershell
Copy-Item .env.example .env
```

Edit `.env` and update the following variables:

```env
# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_DATABASE=employee_tracking

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRATION=24h

# Firebase (Get from Firebase Console)
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_PRIVATE_KEY=your-firebase-private-key
FIREBASE_CLIENT_EMAIL=your-firebase-client-email

# Geofencing
GEOFENCE_DEFAULT_RADIUS=100
GEOFENCE_MIN_GPS_ACCURACY=50
GEOFENCE_COOLDOWN_MINUTES=3
```

### 4. Start PostgreSQL with Docker

```powershell
docker-compose up -d postgres pgadmin
```

This will start:
- PostgreSQL with PostGIS on port 5432
- pgAdmin on port 5050 (http://localhost:5050)
  - Email: admin@admin.com
  - Password: admin

### 5. Run Database Migrations

```powershell
npm run migration:run
```

### 6. Seed Database (Optional)

```powershell
npm run seed
```

This creates:
- Admin user: admin@example.com / Admin@123
- Manager user: manager@example.com / Manager@123
- Employee user: employee@example.com / Employee@123
- Sample geofences and data

## 🏃 Running the Application

### Development Mode

```powershell
npm run start:dev
```

The API will be available at:
- **API**: http://localhost:4000/api
- **Swagger Docs**: http://localhost:4000/api/docs
- **Health Check**: http://localhost:4000/api/health

### Production Mode

```powershell
# Build
npm run build

# Start
npm run start:prod
```

### Using Docker Compose (Full Stack)

```powershell
docker-compose up -d
```

This starts all services:
- Backend API on port 4000
- PostgreSQL on port 5432
- pgAdmin on port 5050

## 📚 API Documentation

Once the application is running, visit:

**http://localhost:4000/api/docs**

The Swagger UI provides:
- Interactive API testing
- Request/response schemas
- Authentication testing
- Example payloads

## 🔑 Authentication

### Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "Admin@123"
}
```

Response:
```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refresh_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "email": "admin@example.com",
    "role": "admin",
    "name": "Admin User"
  }
}
```

### Using the Token

Add the token to the Authorization header:

```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## 🗺️ Core Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `POST /api/auth/refresh` - Refresh token
- `GET /api/auth/me` - Get current user
- `POST /api/auth/logout` - Logout

### Employees
- `GET /api/employees` - List employees (with pagination, search, filter)
- `POST /api/employees` - Create employee
- `GET /api/employees/:id` - Get employee details
- `PATCH /api/employees/:id` - Update employee
- `DELETE /api/employees/:id` - Delete employee

### Geofences
- `GET /api/geofences` - List geofences
- `POST /api/geofences` - Create geofence
- `GET /api/geofences/:id` - Get geofence details
- `PATCH /api/geofences/:id` - Update geofence
- `DELETE /api/geofences/:id` - Delete geofence
- `POST /api/geofences/check` - Check if location is within geofence

### Clock Events
- `POST /api/clock-events/clock-in` - Clock in
- `POST /api/clock-events/clock-out` - Clock out
- `GET /api/clock-events` - Get clock events history
- `GET /api/clock-events/current` - Get current active clock-in

### Locations
- `POST /api/locations/batch` - Batch update locations
- `GET /api/locations/employee/:id` - Get employee location history

### Reports
- `GET /api/reports/attendance` - Get attendance report
- `GET /api/reports/attendance/export` - Export to CSV
- `GET /api/reports/attendance/export/excel` - Export to Excel
- `GET /api/reports/summary` - Get summary metrics

### Notifications
- `GET /api/notifications` - List notifications
- `PATCH /api/notifications/:id/read` - Mark as read
- `PATCH /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Archive notification

## 🧪 Testing

```powershell
# Unit tests
npm run test

# E2E tests
npm run test:e2e

# Test coverage
npm run test:cov
```

## 📊 Database Management

### Create Migration

```powershell
npm run migration:generate -- src/database/migrations/MigrationName
```

### Run Migrations

```powershell
npm run migration:run
```

### Revert Migration

```powershell
npm run migration:revert
```

### Access pgAdmin

1. Open http://localhost:5050
2. Login with admin@admin.com / admin
3. Add server:
   - Host: postgres
   - Port: 5432
   - Username: postgres
   - Password: postgres
   - Database: employee_tracking

## 🔧 Configuration

### Geofencing Settings

Configure in `.env`:

```env
GEOFENCE_DEFAULT_RADIUS=100        # Default radius in meters
GEOFENCE_MIN_RADIUS=50             # Minimum allowed radius
GEOFENCE_MAX_RADIUS=5000           # Maximum allowed radius
GEOFENCE_MIN_GPS_ACCURACY=50       # Minimum GPS accuracy required
GEOFENCE_COOLDOWN_MINUTES=3        # Cooldown to prevent bounce
```

### Timezone

The application uses Asia/Dubai timezone by default. Change in `.env`:

```env
TIMEZONE=Asia/Dubai
```

## 🐳 Docker Commands

```powershell
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f backend

# Rebuild and start
docker-compose up -d --build

# Remove volumes (clean slate)
docker-compose down -v
```

## 📁 Project Structure

```
src/
├── config/              # Configuration files
│   └── typeorm.config.ts
├── modules/
│   ├── auth/           # Authentication module
│   ├── employees/      # Employee management
│   ├── geofences/      # Geofence management
│   ├── clock-events/   # Clock in/out
│   ├── locations/      # Location tracking
│   ├── reports/        # Reporting
│   └── notifications/  # Notifications
├── database/
│   ├── migrations/     # Database migrations
│   └── seeds/          # Seed data
├── common/             # Shared utilities
│   ├── decorators/
│   ├── guards/
│   ├── filters/
│   └── interceptors/
├── app.module.ts       # Root module
└── main.ts             # Application entry point
```

## 🔐 Security

- JWT tokens with HS256 algorithm
- Password hashing with bcrypt
- Role-based access control (RBAC)
- Input validation with class-validator
- SQL injection prevention with TypeORM
- CORS configuration
- Rate limiting (configurable)

## 🚨 Troubleshooting

### Database Connection Issues

```powershell
# Check if PostgreSQL is running
docker ps

# Check logs
docker-compose logs postgres

# Restart PostgreSQL
docker-compose restart postgres
```

### Migration Issues

```powershell
# Drop database and recreate
docker-compose down -v
docker-compose up -d postgres
npm run migration:run
npm run seed
```

### Port Already in Use

```powershell
# Find process using port 4000
netstat -ano | findstr :4000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

## 📝 License

MIT

## 👥 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ using NestJS, TypeScript, and PostgreSQL**
