const { GoogleGenerativeAI } = require('@google/generative-ai');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const generateDocumentSummary = async (content) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
    Please provide a comprehensive summary of the following document content. 
    The summary should be:
    - Concise but comprehensive
    - Highlight key points and main ideas
    - Organized in a clear structure
    - No more than 200 words
    
    Document Content:
    ${content}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const summary = response.text();

    return {
      success: true,
      summary: summary.trim()
    };
  } catch (error) {
    console.error('AI Summary Error:', error);
    return {
      success: false,
      error: 'Failed to generate summary'
    };
  }
};

const generateDocumentInsights = async (content) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
    Analyze the following document and provide actionable insights. 
    Include:
    - Key themes and topics
    - Important takeaways
    - Suggestions for improvement
    - Potential questions or discussion points
    
    Document Content:
    ${content}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const insights = response.text();

    return {
      success: true,
      insights: insights.trim()
    };
  } catch (error) {
    console.error('AI Insights Error:', error);
    return {
      success: false,
      error: 'Failed to generate insights'
    };
  }
};

const improveWriting = async (content) => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-pro' });

    const prompt = `
    Please improve the following text by:
    - Enhancing clarity and readability
    - Fixing grammar and style issues
    - Maintaining the original meaning and tone
    - Making it more engaging
    
    Original Text:
    ${content}
    
    Provide only the improved version without explanations.
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const improvedContent = response.text();

    return {
      success: true,
      improvedContent: improvedContent.trim()
    };
  } catch (error) {
    console.error('AI Writing Improvement Error:', error);
    return {
      success: false,
      error: 'Failed to improve writing'
    };
  }
};

module.exports = {
  generateDocumentSummary,
  generateDocumentInsights,
  improveWriting
};
