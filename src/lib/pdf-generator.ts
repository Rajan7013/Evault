// PDF generation utility with proper formatting and colors
export function generateStyledPDF(question: string, answer: string, images: string[] = []): string {
  // This would use a PDF generation library like jsPDF or Puppeteer
  // For now, we'll create a structured HTML that can be converted to PDF
  
  const styledHTML = `
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>AI Analysis Result</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 20px;
            background-color: #f8f9fa;
        }
        
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 10px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        
        .header {
            text-align: center;
            margin-bottom: 30px;
            padding-bottom: 20px;
            border-bottom: 3px solid #6366f1;
        }
        
        .header h1 {
            color: #1e293b;
            font-size: 28px;
            margin: 0;
            font-weight: 700;
        }
        
        .question-section {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 20px;
            border-radius: 8px;
            margin-bottom: 25px;
        }
        
        .question-label {
            font-size: 14px;
            font-weight: 600;
            text-transform: uppercase;
            letter-spacing: 1px;
            margin-bottom: 10px;
            opacity: 0.9;
        }
        
        .question-text {
            font-size: 18px;
            font-weight: 500;
            line-height: 1.4;
        }
        
        .answer-section {
            background: #ffffff;
            padding: 25px;
            border-left: 4px solid #10b981;
            margin-bottom: 20px;
        }
        
        .answer-label {
            color: #059669;
            font-size: 16px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.5px;
            margin-bottom: 15px;
            padding-bottom: 8px;
            border-bottom: 2px solid #d1fae5;
        }
        
        .answer-content h2 {
            color: #1f2937;
            font-size: 20px;
            font-weight: 600;
            margin: 20px 0 12px 0;
            padding-bottom: 5px;
            border-bottom: 1px solid #e5e7eb;
        }
        
        .answer-content h3 {
            color: #374151;
            font-size: 16px;
            font-weight: 600;
            margin: 15px 0 8px 0;
            text-decoration: underline;
            text-decoration-color: #6366f1;
            text-underline-offset: 3px;
        }
        
        .answer-content p {
            color: #4b5563;
            font-size: 14px;
            margin-bottom: 12px;
            text-align: justify;
        }
        
        .answer-content ol {
            color: #374151;
            padding-left: 20px;
        }
        
        .answer-content ul {
            color: #374151;
            padding-left: 20px;
        }
        
        .answer-content li {
            margin-bottom: 8px;
            font-size: 14px;
        }
        
        .numbered-list {
            counter-reset: item;
            padding-left: 0;
        }
        
        .numbered-list li {
            display: block;
            margin-bottom: 10px;
            padding-left: 30px;
            position: relative;
        }
        
        .numbered-list li:before {
            content: counter(item) ".";
            counter-increment: item;
            position: absolute;
            left: 0;
            top: 0;
            color: #6366f1;
            font-weight: 700;
            font-size: 16px;
        }
        
        .bullet-list li {
            position: relative;
            padding-left: 20px;
        }
        
        .bullet-list li:before {
            content: "•";
            color: #10b981;
            font-weight: 700;
            position: absolute;
            left: 0;
        }
        
        .image-placeholder {
            background: linear-gradient(135deg, #f3f4f6 0%, #e5e7eb 100%);
            border: 2px dashed #9ca3af;
            border-radius: 8px;
            padding: 20px;
            text-align: center;
            margin: 15px 0;
            color: #6b7280;
            font-style: italic;
        }
        
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #e5e7eb;
            text-align: center;
            color: #6b7280;
            font-size: 12px;
        }
        
        @media print {
            body { background-color: white; }
            .container { box-shadow: none; }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>🤖 AI Analysis Result</h1>
        </div>
        
        <div class="question-section">
            <div class="question-label">Question</div>
            <div class="question-text">${question}</div>
        </div>
        
        <div class="answer-section">
            <div class="answer-label">Answer</div>
            <div class="answer-content">
                ${formatAnswerContent(answer, images)}
            </div>
        </div>
        
        <div class="footer">
            Generated by AcadeShare AI • ${new Date().toLocaleDateString()}
        </div>
    </div>
</body>
</html>`;
  
  return styledHTML;
}

function formatAnswerContent(answer: string, images: string[] = []): string {
  let formatted = answer;
  
  // Convert numbered lists
  formatted = formatted.replace(/^\d+\.\s+(.+)$/gm, '<li>$1</li>');
  formatted = formatted.replace(/(<li>.*<\/li>)/s, '<ol class="numbered-list">$1</ol>');
  
  // Convert bullet points
  formatted = formatted.replace(/^-\s+(.+)$/gm, '<li>$1</li>');
  formatted = formatted.replace(/(<li>.*<\/li>)/s, '<ul class="bullet-list">$1</ul>');
  
  // Convert headings
  formatted = formatted.replace(/^([A-Z][^:\n]*):$/gm, '<h2>$1</h2>');
  formatted = formatted.replace(/^([a-z][^:\n]*):$/gm, '<h3>$1</h3>');
  
  // Convert paragraphs
  formatted = formatted.replace(/\n\n/g, '</p><p>');
  formatted = '<p>' + formatted + '</p>';
  
  // Add image placeholders
  images.forEach((image, index) => {
    formatted += `<div class="image-placeholder">📊 ${image}</div>`;
  });
  
  return formatted;
}

export function downloadPDF(htmlContent: string, filename: string = 'ai-analysis.pdf'): void {
  // This would use a library like Puppeteer or jsPDF to generate actual PDF
  // For now, we'll create a downloadable HTML file
  
  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename.replace('.pdf', '.html');
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}