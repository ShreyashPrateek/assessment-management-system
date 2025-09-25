require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');

const { register, login, verify } = require('./controllers/authController');
const { generateReport, downloadReport } = require('./controllers/reportController');
const { authenticateToken } = require('./middleware/auth');
const { assessmentData } = require('./data/data.js');
const assessmentConfig = require('./config/assessmentConfig.json');

const app = express();
const PORT = process.env.PORT || 3001;

// Security middleware
app.use(helmet());
app.use(cors({
  origin: ['http://localhost:3000', 'http://localhost:5173', 'http://localhost:5174'],
  credentials: true
}));

// Disable rate limiting for development
if (process.env.NODE_ENV === 'production') {
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests from this IP'
  });
  app.use('/api/', limiter);
}

// Body parsing
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Auth routes
app.post('/api/auth/register', register);
app.post('/api/auth/login', login);
app.get('/api/auth/verify', authenticateToken, verify);

// Get available sessions
app.get('/api/sessions', (req, res) => {
  const sessions = assessmentData.map(data => ({
    session_id: data.session_id,
    assessment_id: data.assessment_id,
    assessment_name: assessmentConfig[data.assessment_id]?.name || 'Unknown Assessment'
  }));
  res.json({ sessions });
});

// Test route
app.post('/api/test', (req, res) => {
  console.log('Test endpoint hit:', req.body);
  res.json({ message: 'Test successful', body: req.body });
});

// Report routes
app.post('/api/reports/generate', authenticateToken, generateReport);
app.get('/api/reports/download/:filename', downloadReport);

// Error handling middleware
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({ 
    error: 'Internal server error',
    message: process.env.NODE_ENV === 'development' ? err.message : 'Something went wrong'
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Environment: ${process.env.NODE_ENV || 'development'}`);
});