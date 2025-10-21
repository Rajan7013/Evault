// Fixed PDF generation with proper styling and colors
export function generateStyledPDF(question: string, answer: string, images: string[] = []): void {
  const printWindow = window.open('', '_blank');
  if (printWindow) {
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>AI Analysis - ${question.substring(0, 50)}...</title>
        <style>
          * { box-sizing: border-box; }
          body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            line-height: 1.6;
            margin: 0;
            padding: 20px;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            color: #1f2937;
          }
          .container {
            max-width: 800px;
            margin: 0 auto;
            background: white;
            padding: 30px;
            border-radius: 15px;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
            border: 1px solid #e5e7eb;
          }
          .header {
            text-align: center;
            margin-bottom: 30px;
            padding: 25px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border-radius: 12px;
            box-shadow: 0 4px 15px rgba(102, 126, 234, 0.3);
          }
          .question-section {
            margin-bottom: 25px;
            padding: 20px;
            background: linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%);
            color: white;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(79, 70, 229, 0.3);
          }
          .answer-section {
            margin-bottom: 25px;
            padding: 25px;
            background: #ffffff;
            border-left: 6px solid #10b981;
            border-radius: 10px;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          }
          .numbered-item {
            margin: 12px 0;
            padding: 10px 15px 10px 30px;
            position: relative;
            background: #f0f9ff;
            border-left: 4px solid #3b82f6;
            border-radius: 6px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          }
          .numbered-item .number {
            position: absolute;
            left: 10px;
            top: 10px;
            color: #1d4ed8;
            font-weight: bold;
            font-size: 16px;
          }
          .bullet-item {
            margin: 10px 0;
            padding: 8px 15px 8px 25px;
            position: relative;
            background: #f0fdf4;
            border-left: 4px solid #22c55e;
            border-radius: 6px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          }
          .bullet-item .bullet {
            position: absolute;
            left: 10px;
            top: 8px;
            color: #16a34a;
            font-weight: bold;
            font-size: 18px;
          }
          .main-heading {
            color: #1f2937;
            font-size: 18px;
            font-weight: 700;
            margin: 20px 0 12px 0;
            padding: 12px 15px;
            background: linear-gradient(135deg, #e0e7ff 0%, #c7d2fe 100%);
            border-left: 6px solid #4f46e5;
            border-radius: 8px;
            text-decoration: underline;
            text-decoration-color: #4f46e5;
            box-shadow: 0 2px 8px rgba(79, 70, 229, 0.1);
          }
          .sub-heading {
            color: #374151;
            font-size: 16px;
            font-weight: 600;
            margin: 15px 0 8px 0;
            padding: 10px 12px;
            background: #f3f4f6;
            border-left: 4px solid #10b981;
            border-radius: 6px;
            text-decoration: underline;
            text-decoration-color: #10b981;
            box-shadow: 0 2px 4px rgba(0,0,0,0.05);
          }
          .images-section {
            margin-bottom: 25px;
            padding: 20px;
            background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
            border-radius: 12px;
            border: 2px solid #cbd5e1;
            box-shadow: 0 4px 15px rgba(0,0,0,0.1);
          }
          .image-container {
            margin-bottom: 20px;
            padding: 15px;
            background: white;
            border-radius: 10px;
            box-shadow: 0 4px 8px rgba(0,0,0,0.1);
            border: 2px solid #e5e7eb;
            text-align: center;
          }
          .image-container img {
            max-width: 100%;
            height: 300px;
            object-fit: cover;
            border-radius: 8px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            border: 3px solid #e5e7eb;
          }
          .image-placeholder {
            padding: 40px;
            background: #f3f4f6;
            border: 3px dashed #9ca3af;
            border-radius: 8px;
            color: #6b7280;
            font-style: italic;
            font-size: 16px;
          }
          @media print {
            body { background: white !important; }
            .container { box-shadow: none !important; }
            @page { margin: 0.5in; }
            img { max-height: 250px !important; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <h1 style="margin: 0; font-size: 26px; font-weight: bold;">🤖 AI Document Analysis</h1>
            <p style="margin: 8px 0 0 0; opacity: 0.9; font-size: 14px;">Generated on ${new Date().toLocaleDateString()}</p>
          </div>

          <div class="question-section">
            <h2 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 600; text-transform: uppercase; letter-spacing: 1px;">QUESTION</h2>
            <p style="margin: 0; font-size: 18px; font-weight: 500; line-height: 1.4;">${question}</p>
          </div>

          <div class="answer-section">
            <h2 style="margin: 0 0 18px 0; color: #059669; font-size: 16px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.5px; padding-bottom: 10px; border-bottom: 3px solid #d1fae5;">ANSWER</h2>
            <div style="color: #374151; font-size: 14px; line-height: 1.6;">
              ${formatAnswerContent(answer)}
            </div>
          </div>

          ${images.length > 0 ? `
          <div class="images-section">
            <h3 style="margin: 0 0 20px 0; color: #1e40af; font-size: 18px; font-weight: 700; text-align: center; padding: 12px; background: #dbeafe; border-radius: 8px; border: 2px solid #3b82f6;">📊 Visual Content & Diagrams</h3>
            ${images.map((img, index) => `
              <div class="image-container">
                <img src="${img}" alt="Academic Diagram ${index + 1}" onerror="this.style.display='none'; this.nextElementSibling.style.display='block';" />
                <div class="image-placeholder" style="display: none;">📊 Academic Diagram: ${getImageTitle(img)}</div>
                <p style="margin: 12px 0 0 0; font-size: 14px; color: #4b5563; font-weight: 600; padding: 10px; background: #f9fafb; border-radius: 6px; border: 1px solid #e5e7eb;">Figure ${index + 1}: ${getImageTitle(img)}</p>
              </div>
            `).join('')}
          </div>
          ` : ''}

          <div style="margin-top: 30px; padding-top: 20px; border-top: 2px solid #e5e7eb; text-align: center; color: #6b7280; font-size: 12px;">
            <p style="margin: 0; font-weight: 500;">Generated by AcadeShare AI • Academic Document Analysis Platform</p>
          </div>
        </div>
      </body>
      </html>
    `);
    printWindow.document.close();
    
    setTimeout(() => {
      printWindow.print();
      printWindow.close();
    }, 3000);
  }
}

function formatAnswerContent(answer: string): string {
  let formatted = answer;
  
  // Remove duplicate question/answer prefix
  formatted = formatted.replace(/^QUESTION:.*?ANSWER:\s*/i, '');
  
  // Format numbered lists
  formatted = formatted.replace(/^(\d+)\s*\.\s+(.+)$/gm, '<div class="numbered-item"><span class="number">$1.</span><span style="color: #1e40af;">$2</span></div>');
  
  // Format bullet points
  formatted = formatted.replace(/^-\s+(.+)$/gm, '<div class="bullet-item"><span class="bullet">•</span><span style="color: #15803d;">$1</span></div>');
  
  // Format lettered lists
  formatted = formatted.replace(/^([a-z])\s*\.\s+(.+)$/gm, '<div style="margin: 8px 0; padding: 8px 15px 8px 25px; position: relative; background: #fdf4ff; border-left: 4px solid #a855f7; border-radius: 6px;"><span style="position: absolute; left: 10px; top: 8px; color: #9333ea; font-weight: bold;">$1.</span><span style="color: #7c3aed;">$2</span></div>');
  
  // Format main headings
  formatted = formatted.replace(/^([A-Z][^:\n]*):$/gm, '<div class="main-heading">$1</div>');
  
  // Format subheadings
  formatted = formatted.replace(/^([a-z][^:\n]*):$/gm, '<div class="sub-heading">$1</div>');
  
  // Format paragraphs
  formatted = formatted.replace(/\n\n/g, '</p><p style="margin: 12px 0; line-height: 1.6; text-align: justify; color: #374151;">');
  formatted = '<p style="margin: 12px 0; line-height: 1.6; text-align: justify; color: #374151;">' + formatted + '</p>';
  
  return formatted;
}

function getImageTitle(img: string): string {
  if (img.includes('transformer')) return 'Transformer Architecture Diagram';
  if (img.includes('bert')) return 'BERT Model Visualization';
  if (img.includes('neural')) return 'Neural Network Structure';
  if (img.includes('encoder')) return 'Encoder-Decoder Model Architecture';
  if (img.includes('attention')) return 'Attention Mechanism Illustration';
  return 'Academic Concept Illustration';
}

export function downloadStyledHTML(question: string, answer: string, images: string[] = []): void {
  const htmlContent = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>AI Analysis - ${question.substring(0, 50)}...</title>
    <style>
        body { font-family: Arial, sans-serif; margin: 20px; background: #f5f5f5; }
        .container { max-width: 800px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; }
        .question { background: #4f46e5; color: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; }
        .answer { background: #f9f9f9; padding: 20px; border-left: 4px solid #10b981; border-radius: 8px; }
        .images { margin-top: 20px; }
        .image-item { margin: 15px 0; text-align: center; }
        .image-item img { max-width: 100%; height: auto; border-radius: 6px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🤖 AI Document Analysis</h1>
        <div class="question">
            <h2>QUESTION</h2>
            <p>${question}</p>
        </div>
        <div class="answer">
            <h2>ANSWER</h2>
            <div>${formatAnswerContent(answer)}</div>
        </div>
        ${images.length > 0 ? `
        <div class="images">
            <h3>📊 Visual Content</h3>
            ${images.map((img, index) => `
                <div class="image-item">
                    <img src="${img}" alt="Diagram ${index + 1}" />
                    <p>Figure ${index + 1}: ${getImageTitle(img)}</p>
                </div>
            `).join('')}
        </div>
        ` : ''}
    </div>
</body>
</html>`;

  const blob = new Blob([htmlContent], { type: 'text/html' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `AI_Analysis_${new Date().toISOString().split('T')[0]}.html`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}