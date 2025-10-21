// Complete PDF generator with all requested features
export function generateCompletePDF(question: string, answer: string, images: string[] = [], imageDescriptions: string[] = []): void {
  const printWindow = window.open('', '_blank', 'width=1200,height=800');
  
  if (!printWindow) {
    alert('Please allow popups to generate PDF');
    return;
  }

  const htmlContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Document Analysis - ${question.substring(0, 50)}...</title>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', 'Roboto', 'Helvetica Neue', Arial, sans-serif;
            line-height: 1.6;
            color: #1a202c;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            min-height: 100vh;
        }
        
        .document-container {
            max-width: 900px;
            margin: 0 auto;
            background: #ffffff;
            border-radius: 20px;
            box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
            overflow: hidden;
            border: 3px solid #e2e8f0;
        }
        
        .header {
            background: linear-gradient(135deg, #4c51bf 0%, #667eea 50%, #764ba2 100%);
            color: white;
            padding: 30px;
            text-align: center;
            position: relative;
            overflow: hidden;
        }
        
        .header::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><defs><pattern id="grain" width="100" height="100" patternUnits="userSpaceOnUse"><circle cx="25" cy="25" r="1" fill="rgba(255,255,255,0.1)"/><circle cx="75" cy="75" r="1" fill="rgba(255,255,255,0.1)"/></pattern></defs><rect width="100" height="100" fill="url(%23grain)"/></svg>');
            opacity: 0.3;
        }
        
        .header h1 {
            font-size: 32px;
            font-weight: 800;
            margin-bottom: 10px;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
            position: relative;
            z-index: 1;
        }
        
        .header .subtitle {
            font-size: 16px;
            opacity: 0.9;
            font-weight: 300;
            position: relative;
            z-index: 1;
        }
        
        .question-section {
            background: linear-gradient(135deg, #3182ce 0%, #2b6cb0 100%);
            color: white;
            padding: 25px 30px;
            margin: 0;
            border-bottom: 4px solid #2c5282;
        }
        
        .question-label {
            font-size: 14px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 12px;
            opacity: 0.9;
        }
        
        .question-text {
            font-size: 20px;
            font-weight: 600;
            line-height: 1.4;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
        }
        
        .answer-section {
            padding: 35px 30px;
            background: #f7fafc;
            border-left: 8px solid #38a169;
            position: relative;
        }
        
        .answer-section::before {
            content: '';
            position: absolute;
            top: 0;
            right: 0;
            width: 100px;
            height: 100px;
            background: linear-gradient(135deg, #38a169 0%, #48bb78 100%);
            opacity: 0.05;
            border-radius: 50%;
            transform: translate(50%, -50%);
        }
        
        .answer-label {
            color: #2f855a;
            font-size: 16px;
            font-weight: 800;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 20px;
            padding-bottom: 10px;
            border-bottom: 3px solid #c6f6d5;
            position: relative;
            z-index: 1;
        }
        
        .answer-content {
            color: #2d3748;
            font-size: 15px;
            line-height: 1.7;
            position: relative;
            z-index: 1;
        }
        
        .numbered-list {
            margin: 15px 0;
            padding: 15px 20px 15px 45px;
            background: linear-gradient(135deg, #ebf8ff 0%, #bee3f8 100%);
            border-left: 5px solid #3182ce;
            border-radius: 10px;
            position: relative;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }
        
        .numbered-list::before {
            content: counter(item);
            counter-increment: item;
            position: absolute;
            left: 15px;
            top: 15px;
            background: #3182ce;
            color: white;
            width: 25px;
            height: 25px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font-weight: bold;
            font-size: 14px;
        }
        
        .bullet-list {
            margin: 12px 0;
            padding: 12px 20px 12px 35px;
            background: linear-gradient(135deg, #f0fff4 0%, #c6f6d5 100%);
            border-left: 5px solid #38a169;
            border-radius: 8px;
            position: relative;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        .bullet-list::before {
            content: '•';
            position: absolute;
            left: 15px;
            top: 12px;
            color: #38a169;
            font-size: 20px;
            font-weight: bold;
        }
        
        .letter-list {
            margin: 12px 0;
            padding: 12px 20px 12px 35px;
            background: linear-gradient(135deg, #faf5ff 0%, #e9d8fd 100%);
            border-left: 5px solid #805ad5;
            border-radius: 8px;
            position: relative;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        .main-heading {
            color: #1a202c;
            font-size: 22px;
            font-weight: 800;
            margin: 25px 0 15px 0;
            padding: 15px 20px;
            background: linear-gradient(135deg, #edf2f7 0%, #e2e8f0 100%);
            border-left: 8px solid #4c51bf;
            border-radius: 10px;
            text-decoration: underline;
            text-decoration-color: #4c51bf;
            text-underline-offset: 5px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
        }
        
        .sub-heading {
            color: #2d3748;
            font-size: 18px;
            font-weight: 700;
            margin: 20px 0 10px 0;
            padding: 12px 15px;
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border-left: 6px solid #38a169;
            border-radius: 8px;
            text-decoration: underline;
            text-decoration-color: #38a169;
            text-underline-offset: 3px;
            box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05);
        }
        
        .images-section {
            background: linear-gradient(135deg, #f0f4f8 0%, #d6e8f5 100%);
            padding: 30px;
            margin: 0;
            border-top: 4px solid #3182ce;
        }
        
        .images-title {
            color: #2c5282;
            font-size: 24px;
            font-weight: 800;
            text-align: center;
            margin-bottom: 25px;
            padding: 15px;
            background: linear-gradient(135deg, #bee3f8 0%, #90cdf4 100%);
            border-radius: 12px;
            border: 3px solid #3182ce;
            text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.1);
        }
        
        .image-container {
            margin-bottom: 25px;
            padding: 20px;
            background: white;
            border-radius: 15px;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.1);
            border: 2px solid #e2e8f0;
            text-align: center;
        }
        
        .image-container img {
            max-width: 100%;
            height: 350px;
            object-fit: cover;
            border-radius: 12px;
            box-shadow: 0 8px 16px rgba(0, 0, 0, 0.15);
            border: 4px solid #e2e8f0;
            margin-bottom: 15px;
        }
        
        .image-placeholder {
            height: 350px;
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border: 4px dashed #a0aec0;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #718096;
            font-size: 18px;
            font-weight: 600;
            text-align: center;
            margin-bottom: 15px;
        }
        
        .image-caption {
            font-size: 16px;
            color: #4a5568;
            font-weight: 600;
            padding: 12px 15px;
            background: linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%);
            border-radius: 8px;
            border: 1px solid #e2e8f0;
            margin: 0;
        }
        
        .footer {
            background: linear-gradient(135deg, #2d3748 0%, #4a5568 100%);
            color: white;
            padding: 25px;
            text-align: center;
            font-size: 14px;
            font-weight: 500;
        }
        
        .content-wrapper {
            counter-reset: item;
        }
        
        @media print {
            body {
                background: white !important;
                padding: 0 !important;
            }
            
            .document-container {
                box-shadow: none !important;
                border: none !important;
                border-radius: 0 !important;
            }
            
            .image-container img {
                max-height: 300px !important;
            }
            
            @page {
                margin: 0.5in;
                size: A4;
            }
        }
    </style>
</head>
<body>
    <div class="document-container">
        <div class="header">
            <h1>🤖 AI Document Analysis</h1>
            <div class="subtitle">Generated on ${new Date().toLocaleDateString('en-US', { 
                weekday: 'long', 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })}</div>
        </div>
        
        <div class="question-section">
            <div class="question-label">Question</div>
            <div class="question-text">${question}</div>
        </div>
        
        <div class="answer-section">
            <div class="answer-label">AI Answer</div>
            <div class="answer-content content-wrapper">
                ${formatCompleteAnswer(answer)}
            </div>
        </div>
        
        ${images.length > 0 ? `
        <div class="images-section">
            <div class="images-title">📊 Visual Content & Diagrams</div>
            ${images.map((img, index) => `
                <div class="image-container">
                    <img src="${img}" alt="Academic Diagram ${index + 1}" 
                         onerror="this.style.display='none'; this.nextElementSibling.style.display='flex';" />
                    <div class="image-placeholder" style="display: none;">
                        📊 ${imageDescriptions[index] || `Academic Diagram ${index + 1}`}
                    </div>
                    <div class="image-caption">
                        ${imageDescriptions[index] || `Figure ${index + 1}: Academic Concept Illustration`}
                    </div>
                </div>
            `).join('')}
        </div>
        ` : ''}
        
        <div class="footer">
            Generated by AcadeShare AI • Academic Document Analysis Platform<br>
            Powered by Advanced AI Technology
        </div>
    </div>
</body>
</html>`;

  printWindow.document.write(htmlContent);
  printWindow.document.close();
  
  // Wait for images to load, then trigger print
  setTimeout(() => {
    printWindow.focus();
    printWindow.print();
    
    // Close window after printing
    setTimeout(() => {
      printWindow.close();
    }, 1000);
  }, 4000);
}

function formatCompleteAnswer(answer: string): string {
  let formatted = answer;
  
  // Remove duplicate question/answer prefix
  formatted = formatted.replace(/^QUESTION:.*?ANSWER:\s*/i, '');
  
  // Format numbered lists (1. 2. 3.)
  formatted = formatted.replace(/^(\d+)\s*\.\s+(.+)$/gm, '<div class="numbered-list">$2</div>');
  
  // Format bullet points (-)
  formatted = formatted.replace(/^-\s+(.+)$/gm, '<div class="bullet-list">$1</div>');
  
  // Format lettered lists (a. b. c.)
  formatted = formatted.replace(/^([a-z])\s*\.\s+(.+)$/gm, '<div class="letter-list"><strong>$1.</strong> $2</div>');
  
  // Format main headings (lines ending with colon, starting with capital)
  formatted = formatted.replace(/^([A-Z][^:\n]*):$/gm, '<div class="main-heading">$1</div>');
  
  // Format subheadings (lines ending with colon, starting with lowercase)
  formatted = formatted.replace(/^([a-z][^:\n]*):$/gm, '<div class="sub-heading">$1</div>');
  
  // Format paragraphs
  formatted = formatted.replace(/\n\n/g, '</p><p style="margin: 15px 0; line-height: 1.7; text-align: justify;">');
  formatted = '<p style="margin: 15px 0; line-height: 1.7; text-align: justify;">' + formatted + '</p>';
  
  return formatted;
}

// Alternative download function for HTML file
export function downloadCompleteHTML(question: string, answer: string, images: string[] = [], imageDescriptions: string[] = []): void {
  const htmlContent = formatCompleteAnswer(answer);
  
  const fullHTML = `<!DOCTYPE html>
<html>
<head>
    <title>AI Analysis - ${question}</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; line-height: 1.6; }
        .question { background: #4c51bf; color: white; padding: 20px; border-radius: 10px; margin-bottom: 20px; }
        .answer { background: #f7fafc; padding: 20px; border-left: 5px solid #38a169; border-radius: 10px; }
        .images { margin-top: 30px; }
        .image-item { margin: 20px 0; text-align: center; }
        .image-item img { max-width: 100%; height: auto; border-radius: 10px; }
        .numbered-list { background: #ebf8ff; padding: 10px; margin: 10px 0; border-left: 4px solid #3182ce; }
        .bullet-list { background: #f0fff4; padding: 10px; margin: 10px 0; border-left: 4px solid #38a169; }
        .main-heading { font-size: 20px; font-weight: bold; color: #1a202c; margin: 20px 0 10px 0; text-decoration: underline; }
        .sub-heading { font-size: 16px; font-weight: bold; color: #2d3748; margin: 15px 0 8px 0; text-decoration: underline; }
    </style>
</head>
<body>
    <h1>🤖 AI Document Analysis</h1>
    <div class="question">
        <h2>QUESTION</h2>
        <p>${question}</p>
    </div>
    <div class="answer">
        <h2>ANSWER</h2>
        ${htmlContent}
    </div>
    ${images.length > 0 ? `
    <div class="images">
        <h2>📊 Visual Content</h2>
        ${images.map((img, index) => `
            <div class="image-item">
                <img src="${img}" alt="Diagram ${index + 1}" />
                <p><strong>${imageDescriptions[index] || `Figure ${index + 1}: Academic Illustration`}</strong></p>
            </div>
        `).join('')}
    </div>
    ` : ''}
    <hr>
    <p><em>Generated by AcadeShare AI on ${new Date().toLocaleDateString()}</em></p>
</body>
</html>`;

  const blob = new Blob([fullHTML], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AI_Analysis_${new Date().toISOString().split('T')[0]}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}