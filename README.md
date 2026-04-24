# Music Organizer API

API backend for Music Organizer application built with Node.js, Express, and Sequelize.

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL

### Installation
1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up environment variables:
   Copy `.env.example` to `.env` and fill in the details.

### Database Configuration
The application is currently configured to use a Supabase PostgreSQL instance:
- **Host**: `aws-1-ap-southeast-1.pooler.supabase.com`
- **Database**: `postgres`
- **User**: `postgres.zyxamvnglxnjqemxsqak`
- **Port**: `6543`

### Database Setup
Run migrations and seeders:
```bash
npx sequelize-cli db:migrate
npx sequelize-cli db:seed:all
```

## 🛠 Features
- JWT Authentication (Register/Login/Refresh Token)
- Role-based Access Control (RBAC)
- Product & Ticket Management
- Music & Video Library
- Event Lineup
- Payment Integration (Midtrans)
- Image/Video Upload (Cloudinary)

## 📡 API Endpoints
All endpoints are prefixed with `/api/v1`.

- **Auth**: `/auth`
- **Users**: `/users`
- **Music**: `/music`
- **Merch**: `/merch`
- **Tickets**: `/tickets`
- **Videos**: `/videos`
- **Lineup**: `/lineup`
- **Products**: `/products`
- **Orders**: `/orders`
+
+## 🔍 Pagination, Search & Filtering
+All `GET` list endpoints (e.g., `/api/v1/music`, `/api/v1/merch`) support the following query parameters:
+
+- **Pagination**:
+  - `page`: Page number (default: `1`)
+  - `limit`: Items per page (default: `10`)
+- **Sorting**:
+  - `sort`: Field to sort by (default: `createdAt`)
+  - `order`: Sort direction (`ASC` or `DESC`, default: `DESC`)
+- **Search**:
+  - `search`: Generic keyword search across title/name/artist fields.
+- **Filtering**:
+  - Any model attribute can be used as a filter (e.g., `/api/v1/music?artist=ArtistName` or `/api/v1/merch?price=100`).

## 🚀 Production Deployment (AWS + PM2)

### 1. Server Setup
1. Install Node.js and PM2 on your AWS instance:
   ```bash
   sudo npm install -g pm2
   ```
2. Clone this repository and install dependencies:
   ```bash
   npm install --production
   ```

### 2. Environment Variables
Create a `.env` file based on `.env.example` and ensure `NODE_ENV` is set to `production` and `PORT` is `8081`.

### 3. Database Execution
Run migrations in production:
```bash
npm run migrate
```

### 4. Start with PM2
Start the application in cluster mode:
```bash
npm run prod
```

### 5. Management Commands
- **Restart**: `npm run prod:restart`
- **Stop**: `npm run prod:stop`
- **Logs**: `npm run prod:logs`
- **Status**: `pm2 status`
