const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

const allowedCategories = [
  "Pothole",
  "Garbage",
  "Street Light",
  "Water Leakage",
  "Road Damage",
  "Other",
];

const allowedSeverity = [
  "Low",
  "Medium",
  "High",
  "Critical",
];

const analyzeIssue = async (title, description) => {
  try {
    const prompt = `
You are an AI assistant for a Smart Civic Issue Reporting System.

Analyze the following issue.

Title:
${title}

Description:
${description}

Return ONLY valid JSON.

{
  "category":"",
  "severity":"",
  "department":"",
  "summary":""
}

Categories:
- Pothole
- Garbage
- Street Light
- Water Leakage
- Road Damage
- Other

Severity:
- Low
- Medium
- High
- Critical

Department examples:
- Municipal Office
- Water Department
- Electricity Department
- Public Works Department

Summary should be under 25 words.
`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    let text = response.text;

    text = text
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    const result = JSON.parse(text);

    if (!allowedCategories.includes(result.category)) {
      result.category = "Other";
    }

    if (!allowedSeverity.includes(result.severity)) {
      result.severity = "Low";
    }

    return result;
  } catch (error) {
    console.error("Gemini Error:", error.message);

    return {
      category: "Other",
      severity: "Low",
      department: "Municipal Office",
      summary: "AI analysis unavailable.",
    };
  }
};

module.exports = {
  analyzeIssue,
};