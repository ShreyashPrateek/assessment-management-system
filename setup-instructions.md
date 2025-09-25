# Setup Instructions - Assessment Management System

Follow these step-by-step instructions to set up and run the Assessment Management System.

## Prerequisites

Before starting, ensure you have:
- Node.js 16 or higher installed
- npm (comes with Node.js)
- A modern web browser
- Terminal/Command prompt access

## Step 1: Clone and Navigate

```bash
# If you have the project folder already
cd assessment-management-system

# Or clone from repository
git clone <repository-url>
cd assessment-management-system
```

## Step 2: Backend Setup

### 2.1 Install Backend Dependencies
```bash
cd backend
npm install
```

### 2.2 Environment Configuration
```bash
# Copy environment template
cp .env.example .env

# Edit the .env file with your preferred settings
# Default values work for local development
```

**Environment Variables:**
```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-here-change-this-in-production
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### 2.3 Verify Backend Structure
Ensure these folders exist:
```bash
# Check if generated-reports folder exists
ls src/generated-reports/

# If not, create it
mkdir -p src/generated-reports
```

### 2.4 Start Backend Server
```bash
# Development mode with auto-restart
npm run dev

# Or production mode
npm start
```

**Expected Output:**
```
Server running on port 5000
Environment: development
```

## Step 3: Frontend Setup

### 3.1 Open New Terminal
Keep the backend running and open a new terminal window.

### 3.2 Install Frontend Dependencies
```bash
cd frontend
npm install
```

### 3.3 Start Frontend Development Server
```bash
npm run dev
```

**Expected Output:**
```
  VITE v5.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: use --host to expose
```

## Step 4: Verify Installation

### 4.1 Check Backend Health
Open browser and visit: `http://localhost:5000/health`

Expected response:
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

### 4.2 Check Frontend
Open browser and visit: `http://localhost:5173/`

You should see the login page.

## Step 5: Test the System

### 5.1 Create User Account
1. Click "Don't have an account? Sign up"
2. Fill in registration form:
   - Username: `testuser`
   - Email: `test@example.com`
   - Password: `password123`
   - Confirm Password: `password123`
3. Click "Sign up"

### 5.2 Generate Test Reports
1. After login, click "Generate Reports"
2. Test with provided session IDs:
   - Enter `session_001` and click "Generate PDF Report"
   - Enter `session_002` and click "Generate PDF Report"
3. Download and verify PDF files are generated

## Step 6: Configuration Testing

### 6.1 Modify Assessment Configuration
Edit `backend/src/config/assessmentConfig.json`:

```json
{
  "as_hr_02": {
    "name": "Health & Fitness Assessment - MODIFIED",
    "sections": [
      {
        "id": "overview",
        "title": "Assessment Overview",
        "order": 1,
        "enabled": true
      },
      {
        "id": "vitals",
        "title": "Key Body Vitals",
        "order": 2,
        "enabled": false
      }
    ]
  }
}
```

### 6.2 Test Configuration Changes
1. Save the configuration file
2. Generate a new report with `session_001`
3. Verify the PDF shows modified title and disabled vitals section

## Troubleshooting

### Backend Issues

**Port Already in Use:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change port in .env file
PORT=5001
```

**Puppeteer Installation Issues:**
```bash
# Reinstall Puppeteer
npm uninstall puppeteer
npm install puppeteer
```

**Permission Issues (macOS/Linux):**
```bash
# Fix permissions for generated-reports folder
chmod 755 backend/src/generated-reports/
```

### Frontend Issues

**Port Conflict:**
```bash
# Vite will automatically suggest alternative port
# Or specify port manually
npm run dev -- --port 3001
```

**CORS Issues:**
- Ensure backend CORS_ORIGIN matches frontend URL
- Check both servers are running
- Verify no browser extensions blocking requests

### PDF Generation Issues

**Template Not Found:**
- Verify HTML templates exist in `backend/src/config/templates/`
- Check file names match assessment IDs exactly

**Data Resolution Errors:**
- Check `backend/src/data/data.js` has correct sample data
- Verify field paths in `fieldMapping.json` are correct

## Production Deployment

### Environment Setup
```env
NODE_ENV=production
JWT_SECRET=very-secure-random-string-for-production
PORT=5000
CORS_ORIGIN=https://your-frontend-domain.com
```

### Build Frontend
```bash
cd frontend
npm run build
```

### Process Management
```bash
# Install PM2 for production
npm install -g pm2

# Start backend with PM2
cd backend
pm2 start src/server.js --name "assessment-backend"

# Serve frontend build
pm2 serve frontend/dist 3000 --name "assessment-frontend"
```

## Verification Checklist

- [ ] Backend server starts without errors
- [ ] Frontend loads in browser
- [ ] User registration works
- [ ] User login works
- [ ] PDF generation works for session_001
- [ ] PDF generation works for session_002
- [ ] Generated PDFs are downloadable
- [ ] Configuration changes affect output
- [ ] All API endpoints respond correctly

## Next Steps

1. **Customize Configuration**: Modify assessment types and field mappings
2. **Add New Templates**: Create HTML templates for new assessment types
3. **Extend Data**: Add more sample data or integrate with real data sources
4. **Deploy**: Set up production environment with proper security

## Support

If you encounter issues:
1. Check the troubleshooting section above
2. Verify all prerequisites are met
3. Check console logs for error messages
4. Ensure all files are in correct locations
5. Restart both servers after configuration changes

The system should now be fully functional and ready for testing and development!