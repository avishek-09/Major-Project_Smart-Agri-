import { PredictionResponse } from '../api';

export function downloadRecommendationAsHTML(result: PredictionResponse, imageUrl: string) {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>Plant Health Assessment Report - ${result.top.plant}</title>
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
          line-height: 1.6;
          color: #333;
          background: white;
          padding: 40px 20px;
        }
        .container {
          max-width: 900px;
          margin: 0 auto;
        }
        header {
          text-align: center;
          margin-bottom: 40px;
          border-bottom: 3px solid #10b981;
          padding-bottom: 20px;
        }
        .logo {
          font-size: 28px;
          font-weight: bold;
          color: #10b981;
          margin-bottom: 10px;
        }
        .report-title {
          font-size: 24px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 10px;
        }
        .report-date {
          font-size: 12px;
          color: #6b7280;
        }
        
        .image-section {
          margin: 30px 0;
          text-align: center;
        }
        .image-section h3 {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .image-section img {
          max-width: 400px;
          width: 100%;
          border-radius: 8px;
          border: 2px solid #d1d5db;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .prediction-section {
          margin: 30px 0;
          background: #f0fdf4;
          padding: 25px;
          border-left: 4px solid #10b981;
          border-radius: 6px;
        }
        .prediction-section h2 {
          font-size: 18px;
          font-weight: 600;
          color: #047857;
          margin-bottom: 15px;
        }
        .prediction-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 15px;
        }
        .prediction-item {
          background: white;
          padding: 15px;
          border-radius: 6px;
          border: 1px solid #d1fae5;
        }
        .prediction-item label {
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          display: block;
          margin-bottom: 8px;
        }
        .prediction-item value {
          font-size: 16px;
          font-weight: bold;
          color: #1f2937;
          display: block;
        }
        
        .recommendation-section {
          margin: 30px 0;
          background: #fffbeb;
          padding: 25px;
          border-left: 4px solid #f59e0b;
          border-radius: 6px;
        }
        .recommendation-section.healthy {
          background: #f0fdf4;
          border-left-color: #10b981;
        }
        .recommendation-section h2 {
          font-size: 18px;
          font-weight: 600;
          color: #d97706;
          margin-bottom: 15px;
        }
        .recommendation-section.healthy h2 {
          color: #047857;
        }
        .recommendation-content {
          font-size: 14px;
          line-height: 1.8;
          color: #374151;
          white-space: pre-wrap;
          word-wrap: break-word;
          margin-bottom: 15px;
        }
        .recommendation-source {
          font-size: 12px;
          color: #6b7280;
          border-top: 1px solid #fce7f3;
          padding-top: 10px;
        }
        .recommendation-section.healthy .recommendation-source {
          border-top-color: #d1fae5;
        }
        
        .info-section {
          background: #eff6ff;
          border-left: 4px solid #3b82f6;
          padding: 15px;
          margin: 20px 0;
          border-radius: 4px;
          font-size: 13px;
          color: #1e40af;
        }
        
        footer {
          margin-top: 50px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
          text-align: center;
          font-size: 12px;
          color: #9ca3af;
        }
        .footer-logo {
          font-weight: 600;
          color: #10b981;
          margin-bottom: 5px;
        }
        
        @media print {
          body {
            padding: 20px;
          }
          .no-print {
            display: none;
          }
        }
      </style>
    </head>
    <body>
      <div class="container">
        <header>
          <div class="logo">🌿 Smart Krishi</div>
          <div class="report-title">Plant Health Assessment Report</div>
          <div class="report-date">Generated on ${new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
          })}</div>
        </header>

        <div class="image-section">
          <h3>📸 Analyzed Leaf Sample</h3>
          <img src="${imageUrl}" alt="Analyzed leaf sample">
        </div>

        <div class="prediction-section">
          <h2>🔍 Detection Results</h2>
          <div class="prediction-grid">
            <div class="prediction-item">
              <label>Plant Species</label>
              <value>${result.top.plant}</value>
            </div>
            <div class="prediction-item">
              <label>Condition Detected</label>
              <value>${result.top.condition}</value>
            </div>
          </div>
        </div>

        <div class="recommendation-section ${result.top.condition.toLowerCase().includes('healthy') ? 'healthy' : ''}">
          <h2>${result.top.condition.toLowerCase().includes('healthy') ? '✨ Health Status' : '💡 AI Recommendation'}</h2>
          <div class="recommendation-content">${result.recommendation}</div>
          <div class="recommendation-source"><strong>Source:</strong> ${result.recommendationSource}</div>
        </div>

        <div class="info-section">
          <strong>ℹ️ Important Note:</strong> This report is generated by AI analysis and should be used as a reference. For critical agricultural decisions, please consult with local agricultural experts and certified agronomists.
        </div>

        <footer>
          <div class="footer-logo">Smart Krishi</div>
          <p>Your AI-Powered Agricultural Assistant for Crop Disease Detection & Management</p>
          <p style="margin-top: 10px;">📧 support@smartkrishi.com | 🌐 www.smartkrishi.com</p>
          <p style="margin-top: 15px; color: #6b7280;">© ${new Date().getFullYear()} Smart Krishi. All rights reserved.</p>
        </footer>
      </div>
    </body>
    </html>
  `;

  const element = document.createElement('a');
  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  element.setAttribute('href', url);
  element.setAttribute('download', `plant-report-${result.top.plant.replace(/\s+/g, '-')}-${new Date().getTime()}.html`);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  URL.revokeObjectURL(url);
}

export function downloadRecommendationAsText(result: PredictionResponse) {
  const textContent = `
╔════════════════════════════════════════════════════════════════════════╗
║                    SMART KRISHI - PLANT HEALTH                         ║
║                   ASSESSMENT REPORT                                    ║
╚════════════════════════════════════════════════════════════════════════╝

Generated: ${new Date().toLocaleDateString('en-US', { 
  weekday: 'long', 
  year: 'numeric', 
  month: 'long', 
  day: 'numeric',
  hour: '2-digit',
  minute: '2-digit'
})}

────────────────────────────────────────────────────────────────────────
📊 DETECTION RESULTS
────────────────────────────────────────────────────────────────────────

Plant Species: ${result.top.plant}
Condition Detected: ${result.top.condition}

────────────────────────────────────────────────────────────────────────
${result.top.condition.toLowerCase().includes('healthy') ? '✨ HEALTH STATUS' : '💡 AI RECOMMENDATION'}
────────────────────────────────────────────────────────────────────────

${result.recommendation}

Source: ${result.recommendationSource}

────────────────────────────────────────────────────────────────────────
ℹ️  IMPORTANT NOTE
────────────────────────────────────────────────────────────────────────

This report is generated by AI analysis and should be used as a reference.
For critical agricultural decisions, please consult with local agricultural
experts and certified agronomists.

════════════════════════════════════════════════════════════════════════

Smart Krishi - Your AI-Powered Agricultural Assistant
Crop Disease Detection & Management

📧 support@smartkrishi.com | 🌐 www.smartkrishi.com

© ${new Date().getFullYear()} Smart Krishi. All rights reserved.

════════════════════════════════════════════════════════════════════════
  `.trim();

  const element = document.createElement('a');
  const blob = new Blob([textContent], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  element.setAttribute('href', url);
  element.setAttribute('download', `plant-report-${result.top.plant.replace(/\s+/g, '-')}-${new Date().getTime()}.txt`);
  element.style.display = 'none';
  document.body.appendChild(element);
  element.click();
  document.body.removeChild(element);
  URL.revokeObjectURL(url);
}

export function downloadRecommendationAsPDF(result: PredictionResponse, imageUrl: string) {
  // Create HTML content for PDF
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <style>
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        body {
          font-family: Arial, sans-serif;
          line-height: 1.6;
          color: #333;
          background: white;
          padding: 40px;
        }
        .container {
          max-width: 800px;
          margin: 0 auto;
        }
        header {
          text-align: center;
          margin-bottom: 40px;
          border-bottom: 3px solid #10b981;
          padding-bottom: 20px;
        }
        .logo {
          font-size: 24px;
          font-weight: bold;
          color: #10b981;
          margin-bottom: 10px;
        }
        .report-title {
          font-size: 22px;
          font-weight: bold;
          color: #1f2937;
          margin-bottom: 10px;
        }
        .report-date {
          font-size: 12px;
          color: #6b7280;
        }
        .image-section {
          margin: 30px 0;
          text-align: center;
        }
        .image-section h3 {
          font-size: 14px;
          font-weight: 600;
          color: #374151;
          margin-bottom: 15px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        .image-section img {
          max-width: 100%;
          height: auto;
          border-radius: 8px;
          border: 2px solid #d1d5db;
          box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .prediction-section {
          margin: 30px 0;
          background: #f0fdf4;
          padding: 20px;
          border-left: 4px solid #10b981;
          border-radius: 6px;
        }
        .prediction-section h2 {
          font-size: 18px;
          font-weight: 600;
          color: #047857;
          margin-bottom: 15px;
        }
        .prediction-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 15px;
        }
        .prediction-item {
          background: white;
          padding: 15px;
          border-radius: 6px;
          border: 1px solid #d1fae5;
        }
        .prediction-item label {
          font-size: 12px;
          font-weight: 600;
          color: #6b7280;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          display: block;
          margin-bottom: 8px;
        }
        .prediction-item value {
          font-size: 16px;
          font-weight: bold;
          color: #1f2937;
          display: block;
        }
        .recommendation-section {
          margin: 30px 0;
          background: #fffbeb;
          padding: 20px;
          border-left: 4px solid #f59e0b;
          border-radius: 6px;
        }
        .recommendation-section.healthy {
          background: #f0fdf4;
          border-left-color: #10b981;
        }
        .recommendation-section h2 {
          font-size: 18px;
          font-weight: 600;
          color: #d97706;
          margin-bottom: 15px;
        }
        .recommendation-section.healthy h2 {
          color: #047857;
        }
        .recommendation-content {
          font-size: 14px;
          line-height: 1.8;
          color: #374151;
          white-space: pre-wrap;
          word-wrap: break-word;
        }
        footer {
          margin-top: 50px;
          padding-top: 20px;
          border-top: 1px solid #e5e7eb;
          text-align: center;
          font-size: 12px;
          color: #9ca3af;
        }
        .footer-logo {
          font-weight: 600;
          color: #10b981;
          margin-bottom: 5px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <header>
          <div class="logo">🌿 Smart Krishi</div>
          <div class="report-title">Plant Health Assessment Report</div>
          <div class="report-date">Generated on ${new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric'
          })}</div>
        </header>

        ${imageUrl ? `
        <div class="image-section">
          <h3>Analyzed Leaf Sample</h3>
          <img src="${imageUrl}" alt="Analyzed leaf sample">
        </div>
        ` : ''}

        <div class="prediction-section">
          <h2>Detection Results</h2>
          <div class="prediction-grid">
            <div class="prediction-item">
              <label>Plant Species</label>
              <value>${result.top?.plant}</value>
            </div>
            <div class="prediction-item">
              <label>Condition Detected</label>
              <value>${result.top?.condition}</value>
            </div>
          </div>
        </div>

        <div class="recommendation-section ${result.top?.condition.toLowerCase().includes('healthy') ? 'healthy' : ''}">
          <h2>${result.top?.condition.toLowerCase().includes('healthy') ? 'Health Status' : 'AI Recommendation'}</h2>
          <div class="recommendation-content">${result.recommendation}</div>
        </div>

        <footer>
          <div class="footer-logo">Smart Krishi</div>
          <p>Your AI-Powered Agricultural Assistant for Crop Disease Detection & Management</p>
          <p style="margin-top: 10px;">For accurate field application, consult with local agricultural experts</p>
        </footer>
      </div>
    </body>
    </html>
  `;

  // Use html2pdf if available, otherwise use print approach
  try {
    if ((window as any).html2pdf) {
      const html2pdf = (window as any).html2pdf;
      const options = {
        margin: 10,
        filename: `plant-report-${result.top?.plant.replace(/\s+/g, '-')}-${new Date().getTime()}.pdf`,
        image: { type: 'jpeg', quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { orientation: 'portrait', unit: 'mm', format: 'a4' }
      };
      html2pdf().set(options).from(htmlContent).save();
      return;
    }
  } catch (e) {
    console.log('html2pdf not available');
  }

  // Fallback: Open print dialog so user can save as PDF
  const printWindow = window.open('', '', 'width=800,height=600');
  if (printWindow) {
    printWindow.document.write(htmlContent);
    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  }
}
