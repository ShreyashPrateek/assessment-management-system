const fs = require('fs').promises;
const path = require('path');
const { resolveAllFields } = require('./dataResolver');

async function generatePDF(sessionData, assessmentConfig) {
  try {
    console.log('Starting PDF generation for:', sessionData.session_id);
    
    // Simple test without field resolution
    const htmlContent = `
<!DOCTYPE html>
<html>
<head>
    <title>Test Report</title>
</head>
<body>
    <h1>Test Report</h1>
    <p>Session: ${sessionData.session_id}</p>
    <p>Assessment: ${sessionData.assessment_id}</p>
    <p>Generated: ${new Date().toLocaleString()}</p>
</body>
</html>`;
    
    const filename = `${sessionData.session_id}_test_${Date.now()}.html`;
    const outputPath = path.join(__dirname, '../generated-reports', filename);
    
    console.log('Writing file to:', outputPath);
    await fs.writeFile(outputPath, htmlContent);
    
    console.log('File written successfully');
    return { filename, path: outputPath };
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw error;
  }
}

module.exports = { generatePDF };