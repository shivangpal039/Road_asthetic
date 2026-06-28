const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const analyzeIssue = async (title, description) => {
  const prompt = `
Analyze the following civic issue.

Title:
${title}

Description:
${description}

Return ONLY valid JSON in this format:

{
  "category":"",
  "severity":"",
  "department":"",
  "summary":""
}

Possible Categories:
- Pothole
- Garbage
- Water Leakage
- Street Light
- Road Damage
- Other

Severity:
- Low
- Medium
- High
- Critical
`;

  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });

  let text = response.text.trim();

  // Remove Markdown code fences if present
  text = text.replace(/```json|```/g, "").trim();

  return JSON.parse(text);
};

module.exports = {
  analyzeIssue,
};