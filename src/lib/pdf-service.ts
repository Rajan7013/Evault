import puppeteer from 'puppeteer';
import { marked } from 'marked';

interface ImageData {
  url: string;
  description: string;
}

function generateHtmlForPdf(question: string, markdownContent: string, images: ImageData[]): string {
  const bodyHtml = marked(markdownContent);

  const cssStyles = `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;700&family=Merriweather:wght@400;700&display=swap');
    
    :root {
      --primary-color: #0d47a1;
      --secondary-color: #00897b;
      --text-color: #212121;
      --bg-light: #f5f7fa;
      --bg-section: #e8f4f8;
      --font-body: 'Inter', sans-serif;
      --font-heading: 'Merriweather', serif;
    }

    body {
      font-family: var(--font-body);
      color: var(--text-color);
      line-height: 1.7;
      -webkit-print-color-adjust: exact;
    }

    .container { padding: 2.5rem; }
    .header { text-align: center; margin-bottom: 2rem; }
    .header h1 { font-family: var(--font-heading); color: var(--primary-color); font-size: 28px; }
    
    .question-box {
      background: linear-gradient(135deg, #e3f2fd, #bbdefb);
      border-left: 6px solid var(--primary-color);
      padding: 1.5rem;
      margin-bottom: 2.5rem;
      border-radius: 8px;
    }
    .question-box h2 {
      margin-top: 0;
      color: var(--primary-color);
      font-family: var(--font-heading);
    }

    .answer-box h2 {
      font-family: var(--font-heading);
      color: var(--secondary-color);
      font-size: 24px;
      border-bottom: 2px solid #b2dfdb;
      padding-bottom: 0.5rem;
      margin-top: 2rem;
    }

    .answer-box h3 {
      font-family: var(--font-heading);
      color: #1e88e5;
      font-size: 20px;
    }

    /* Styled Lists */
    ul, ol { padding-left: 2rem; }
    ul li { 
      list-style-type: none; 
      position: relative; 
      padding-left: 25px; 
      margin-bottom: 0.5rem;
    }
    ul li::before {
      content: '•';
      position: absolute;
      left: 0;
      color: var(--secondary-color);
      font-weight: bold;
      font-size: 20px;
      line-height: 1;
    }
    ol { counter-reset: styled-counter; }
    ol li {
      list-style-type: none;
      position: relative;
      padding-left: 40px;
      margin-bottom: 0.8rem;
    }
    ol li::before {
      counter-increment: styled-counter;
      content: counter(styled-counter);
      position: absolute;
      left: 0;
      top: 0;
      width: 28px;
      height: 28px;
      background-color: var(--primary-color);
      color: white;
      border-radius: 50%;
      text-align: center;
      line-height: 28px;
      font-weight: bold;
      font-size: 14px;
    }

    figure {
      margin: 2rem 0;
      text-align: center;
      page-break-inside: avoid;
    }
    figure img {
      max-width: 90%;
      height: auto;
      border-radius: 8px;
      box-shadow: 0 10px 20px rgba(0,0,0,0.1);
    }
    figcaption {
      margin-top: 0.8rem;
      font-style: italic;
      font-size: 14px;
      color: #555;
    }
  `;

  return `
    <!DOCTYPE html>
    <html>
      <head><style>${cssStyles}</style></head>
      <body>
        <main class="container">
          <header class="header">
            <h1>AI-Powered Research Report</h1>
          </header>
          <section class="question-box">
            <h2>Initial Question</h2>
            <p>${question}</p>
          </section>
          <section class="answer-box">
            ${bodyHtml}
          </section>

        </main>
      </body>
    </html>
  `;
}

export async function generatePdf(question: string, markdownContent: string, images: ImageData[]): Promise<Buffer> {
  const html = generateHtmlForPdf(question, markdownContent, images);
  const browser = await puppeteer.launch({ headless: true, args: ['--no-sandbox'] });
  const page = await browser.newPage();
  
  await page.setContent(html, { waitUntil: 'domcontentloaded', timeout: 10000 });
  
  const pdfBuffer = await page.pdf({
    format: 'A4',
    printBackground: true,
    margin: { top: '1in', right: '1in', bottom: '1in', left: '1in' },
  });

  await browser.close();
  return pdfBuffer;
}