# Assessment Management System

A complete, configuration-driven assessment management system that generates professional PDF reports from assessment data. The system is designed for maximum flexibility - new assessment types can be added through configuration files only, without any code changes.

## 🚀 Key Features

- **Configuration-Driven**: Add new assessment types through JSON configuration only
- **Professional PDF Reports**: High-quality, medical-grade report generation
- **Dynamic Field Mapping**: Complex JSON path resolution with array conditions
- **Authentication System**: JWT-based secure authentication
- **Responsive Frontend**: Modern React interface with Tailwind CSS
- **Multiple Assessment Types**: Supports different report layouts and styling

## 📋 System Requirements

- Node.js 16+ 
- npm or yarn
- Modern web browser

## 🛠️ Installation

### Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## 🔧 Configuration

### Environment Variables (.env)
```env
PORT=5000
JWT_SECRET=your-super-secret-jwt-key-here
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000
```

### Assessment Configuration
Edit `backend/src/config/assessmentConfig.json` to add new assessment types:

```json
{
  "as_new_type": {
    "name": "New Assessment Type",
    "sections": [
      {
        "id": "overview",
        "title": "Overview",
        "order": 1,
        "enabled": true
      }
    ],
    "layout": "comprehensive",
    "colorScheme": "green"
  }
}
```

### Field Mapping
Edit `backend/src/config/fieldMapping.json` to add new fields:

```json
{
  "fields": {
    "new_field": {
      "path": "data.nested.field",
      "unit": "units",
      "classification": "field_type",
      "sections": ["overview"]
    }
  }
}
```

## 📊 API Documentation

### Authentication Endpoints

#### POST /api/auth/register
Register a new user
```json
{
  "username": "string",
  "email": "string", 
  "password": "string"
}
```

#### POST /api/auth/login
Login user
```json
{
  "email": "string",
  "password": "string"
}
```

#### GET /api/auth/verify
Verify JWT token (requires Authorization header)

### Report Endpoints

#### POST /api/reports/generate
Generate PDF report (requires authentication)
```json
{
  "session_id": "session_001"
}
```

#### GET /api/reports/download/:filename
Download generated PDF report (requires authentication)

## 🧪 Testing Data

The system includes two test sessions:

- **session_001** (as_hr_02): Comprehensive Health & Fitness Assessment
- **session_002** (as_card_01): Focused Cardiac Assessment

## 🎯 Usage Examples

### 1. User Registration/Login
1. Navigate to `/register` to create account
2. Login at `/login` 
3. Access dashboard at `/dashboard`

### 2. Generate Reports
1. Go to Report Tester from dashboard
2. Enter session ID (session_001 or session_002)
3. Click "Generate PDF Report"
4. Download the generated PDF

### 3. Adding New Assessment Type
1. Add configuration to `assessmentConfig.json`
2. Add field mappings to `fieldMapping.json`
3. Create HTML template in `templates/` folder
4. System automatically supports new type

## 🔍 Advanced Configuration

### Complex Data Paths
The system supports complex JSON path resolution:

```javascript
// Simple nested path
"vitalsMap.vitals.heart_rate"

// Array with condition
"exercises[id=235].setList[0].time"

// Array with index
"exercises[0].name"
```

### Classification System
Define value ranges and colors:

```json
{
  "classifications": {
    "heart_rate": {
      "normal": { "min": 61, "max": 100, "color": "#22c55e" },
      "high": { "min": 101, "max": 200, "color": "#ef4444" }
    }
  }
}
```

## 🚨 Troubleshooting

### Common Issues

**PDF Generation Fails**
- Check Puppeteer installation: `npm install puppeteer`
- Ensure generated-reports folder exists
- Verify template files exist

**Authentication Issues**
- Check JWT_SECRET in .env file
- Verify token in localStorage
- Check CORS configuration

**Configuration Not Loading**
- Validate JSON syntax in config files
- Check file paths are correct
- Restart server after config changes

### Error Codes
- 400: Bad Request (missing/invalid data)
- 401: Unauthorized (missing/invalid token)
- 404: Not Found (session/file not found)
- 500: Internal Server Error (check logs)

## 🏗️ Architecture

### Backend Structure
```
backend/src/
├── controllers/     # Route handlers
├── middleware/      # Authentication middleware
├── config/         # Configuration files
├── data/           # Sample data
├── utils/          # Utilities (PDF, data resolver)
└── generated-reports/ # Output folder
```

### Frontend Structure
```
frontend/src/
├── components/     # React components
├── services/       # API services
├── App.jsx        # Main app component
└── main.jsx       # Entry point
```

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcrypt
- Input validation and sanitization
- Rate limiting on API endpoints
- CORS configuration
- Secure file download validation

## 📈 Performance

- PDF generation: < 5 seconds
- API responses: < 500ms
- Frontend load: < 2 seconds
- Memory efficient PDF processing

## 🤝 Contributing

1. Fork the repository
2. Create feature branch
3. Make changes
4. Test thoroughly
5. Submit pull request

## 📄 License

MIT License - see LICENSE file for details

## 📞 Support

For issues and questions:
1. Check troubleshooting section
2. Review configuration examples
3. Check API documentation
4. Create GitHub issue if needed# assessment-management-system
