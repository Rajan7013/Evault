import { NextRequest, NextResponse } from 'next/server';
import { generatePdf } from '@/lib/pdf-service';

const GEMINI_API_KEYS = [
  process.env.GEMINI_API_KEY_1,
  process.env.GEMINI_API_KEY_2,
  process.env.GEMINI_API_KEY_3,
  process.env.GEMINI_API_KEY_4,
].filter((key): key is string => !!key);

let currentKeyIndex = 0;

async function analyzeWithGemini(documents: any[], question: string): Promise<string> {
  const apiKey = GEMINI_API_KEYS[currentKeyIndex];
  currentKeyIndex = (currentKeyIndex + 1) % GEMINI_API_KEYS.length;
  
  const prompt = `You are an academic expert. Based on the following documents, provide a comprehensive answer to the question.

DOCUMENTS:
${documents.map((doc, index) => `Document ${index + 1}: ${doc.title}\nSubject: ${doc.subject}\nDescription: ${doc.description}\n---`).join('\n')}

QUESTION: ${question}

IMPORTANT FORMATTING RULES:
1. Write in clear, professional academic language
2. Use proper markdown formatting:
   - # Main Title
   - ## Section Headers
   - ### Subsection Headers
   - **Bold** for emphasis
   - *Italic* for technical terms
   - Numbered lists: 1. 2. 3.
   - Bullet points: - item
3. Structure your answer logically with clear sections
4. Avoid repetitive phrases and fragmented sentences
5. Write complete, well-formed paragraphs

Write a complete, comprehensive answer.`;

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.7, maxOutputTokens: 2048 },
    }),
  });

  if (!response.ok) {
    throw new Error(`Gemini API failed: ${response.status}`);
  }

  const data = await response.json();
  return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response generated';
}

export async function POST(request: NextRequest) {
  try {
    const { documents, question } = await request.json();

    if (!documents || !question) {
      return NextResponse.json({ message: 'Missing documents or question' }, { status: 400 });
    }

    console.log('Step 1: Analyzing documents with AI...');
    // 1. Get structured text and image queries from AI
    const rawResponse = await analyzeWithGemini(documents, question);
    // Clean up the messy AI formatting
    const markdownContent = rawResponse
      .replace(/A:\s*/g, '')                     // Remove "A:" patterns
      .replace(/Q:\s*/g, '')                     // Remove "Q:" patterns  
      .replace(/•\s*/g, '\n- ')                  // Convert bullets to proper markdown
      .replace(/,([A-Z][a-z]+)/g, '. $1')       // Fix comma splices with capitals
      .replace(/,###/g, '\n\n###')              // Fix comma before headers
      .replace(/\*([^*]+)\*/g, '**$1**')        // Fix single asterisks to bold
      .replace(/approach\*/g, 'approach')        // Remove stray asterisks
      .replace(/###\s*###/g, '###')             // Fix duplicate headers
      .replace(/###\s*What is/g, '\n\n## What is') // Fix header levels with spacing
      .replace(/([a-z])([A-Z][a-z])/g, '$1 $2') // Add spaces in camelCase like "RoBERTa"
      .replace(/\(PLMs\)/g, '(Pretrained Language Models)') // Expand abbreviations
      .replace(/\s*,\s*/g, ', ')                // Fix comma spacing
      .replace(/\s+/g, ' ')                     // Remove extra spaces
      .replace(/\n\s*\n\s*\n/g, '\n\n')         // Fix multiple line breaks
      .replace(/^\s+|\s+$/gm, '')               // Trim each line
      .trim();


    console.log('Step 2: Generating PDF...');
    // 2. Generate the PDF
    const pdfBuffer = await generatePdf(question, markdownContent, []);

    // 4. Send PDF back to the client
    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': 'attachment; filename=ai_research_report.pdf',
      },
    });

  } catch (error: any) {
    console.error('Error in /api/generate-report:', error);
    return NextResponse.json({ message: 'Failed to generate report', error: error.message }, { status: 500 });
  }
}