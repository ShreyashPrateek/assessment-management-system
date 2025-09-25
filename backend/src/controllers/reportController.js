const { assessmentData } = require('../data/data');
const assessmentConfig = require('../config/assessmentConfig.json');
const { generatePDF } = require('../utils/pdfGenerator');
const path = require('path');

const generateReport = async (req, res) => {
  try {
    const { session_id } = req.body;

    if (!session_id) {
      return res.status(400).json({ error: 'Session ID is required' });
    }

    const sessionData = assessmentData.find(data => data.session_id === session_id);
    if (!sessionData) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const config = assessmentConfig[sessionData.assessment_id];
    if (!config) {
      return res.status(400).json({ error: 'Assessment configuration not found' });
    }

    const result = await generatePDF(sessionData, config);

    res.json({
      message: 'Report generated successfully',
      filename: result.filename,
      session_id: sessionData.session_id,
      assessment_type: sessionData.assessment_id,
      assessment_name: config.name
    });
  } catch (error) {
    console.error('Report generation error:', error);
    res.status(500).json({ 
      error: 'Failed to generate report',
      details: error.message 
    });
  }
};

const downloadReport = (req, res) => {
  try {
    const { filename } = req.params;
    const { token } = req.query;
    
    // Verify token from query parameter
    if (!token) {
      return res.status(401).json({ error: 'Access token required' });
    }
    
    const jwt = require('jsonwebtoken');
    try {
      jwt.verify(token, process.env.JWT_SECRET);
    } catch (err) {
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
    
    // Security: validate filename
    if (!filename || filename.includes('..') || filename.includes('/')) {
      return res.status(400).json({ error: 'Invalid filename' });
    }

    const filePath = path.join(__dirname, '../generated-reports', filename);
    
    res.download(filePath, (err) => {
      if (err) {
        console.error('Download error:', err);
        res.status(404).json({ error: 'File not found' });
      }
    });
  } catch (error) {
    console.error('Download error:', error);
    res.status(500).json({ error: 'Failed to download file' });
  }
};

module.exports = { generateReport, downloadReport };