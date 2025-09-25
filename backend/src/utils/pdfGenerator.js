const puppeteer = require('puppeteer');
const fs = require('fs').promises;
const path = require('path');
const { resolveAllFields } = require('./dataResolver');

async function generatePDF(sessionData, assessmentConfig) {
  let browser;
  try {
    browser = await puppeteer.launch({ 
      headless: 'new',
      args: ['--no-sandbox', '--disable-setuid-sandbox']
    });
    const page = await browser.newPage();
    
    // Resolve all field values
    const resolvedFields = resolveAllFields(sessionData, sessionData.assessment_id);
    
    // Load HTML template
    const templatePath = path.join(__dirname, '../config/templates', `${sessionData.assessment_id}.html`);
    let htmlContent = await fs.readFile(templatePath, 'utf8');
    
    // Replace placeholders with actual data
    htmlContent = replacePlaceholders(htmlContent, sessionData, resolvedFields, assessmentConfig);
    
    await page.setContent(htmlContent, { waitUntil: 'networkidle0' });
    
    // Generate PDF
    const pdfBuffer = await page.pdf({
      format: 'A4',
      printBackground: true,
      margin: { top: '20px', bottom: '20px', left: '20px', right: '20px' }
    });
    
    // Save PDF
    const filename = `${sessionData.session_id}_${sessionData.assessment_id}_${Date.now()}.pdf`;
    const outputPath = path.join(__dirname, '../generated-reports', filename);
    await fs.writeFile(outputPath, pdfBuffer);
    
    return { filename, path: outputPath };
  } catch (error) {
    console.error('PDF Generation Error:', error);
    throw new Error(`PDF generation failed: ${error.message}`);
  } finally {
    if (browser) {
      await browser.close();
    }
  }
}

function replacePlaceholders(html, sessionData, resolvedFields, assessmentConfig) {
  // Replace basic session data
  html = html.replace(/{{session_id}}/g, sessionData.session_id);
  html = html.replace(/{{assessment_name}}/g, assessmentConfig.name);
  html = html.replace(/{{timestamp}}/g, new Date().toLocaleString());
  html = html.replace(/{{gender}}/g, sessionData.gender || 'N/A');
  html = html.replace(/{{height}}/g, sessionData.height || 'N/A');
  html = html.replace(/{{weight}}/g, sessionData.weight || 'N/A');
  
  // Replace field values
  for (const [fieldKey, fieldData] of Object.entries(resolvedFields)) {
    const value = fieldData.value !== null ? fieldData.value : 'N/A';
    const displayValue = fieldData.unit ? `${value} ${fieldData.unit}` : value;
    
    html = html.replace(new RegExp(`{{${fieldKey}}}`, 'g'), displayValue);
    html = html.replace(new RegExp(`{{${fieldKey}_color}}`, 'g'), fieldData.color);
    html = html.replace(new RegExp(`{{${fieldKey}_classification}}`, 'g'), fieldData.classification);
  }
  
  // Generate sections based on configuration
  let sectionsHtml = '';
  const enabledSections = assessmentConfig.sections.filter(s => s.enabled).sort((a, b) => a.order - b.order);
  
  for (const section of enabledSections) {
    const sectionFields = Object.entries(resolvedFields).filter(([key, data]) => 
      data.sections.includes(section.id)
    );
    
    if (sectionFields.length > 0) {
      sectionsHtml += `<div class="section">
        <h3 class="section-title">${section.title}</h3>
        <div class="section-content">`;
      
      for (const [fieldKey, fieldData] of sectionFields) {
        const value = fieldData.value !== null ? fieldData.value : 'N/A';
        const displayValue = fieldData.unit ? `${value} ${fieldData.unit}` : value;
        
        sectionsHtml += `
          <div class="field-item">
            <span class="field-label">${fieldKey.replace(/_/g, ' ').toUpperCase()}:</span>
            <span class="field-value" style="color: ${fieldData.color}">
              ${displayValue} (${fieldData.classification})
            </span>
          </div>`;
      }
      
      sectionsHtml += `</div></div>`;
    }
  }
  
  html = html.replace('{{sections}}', sectionsHtml);
  
  return html;
}

module.exports = { generatePDF };