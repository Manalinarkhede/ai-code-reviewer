const { GoogleGenAI } = require("@google/genai");
require("dotenv").config();

const genAI = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GEMINI_API_KEY,
});

async function generateContent(prompt) {
  const response = await genAI.models.generateContent({
    model: "gemini-3.6-flash",
    config: {
      systemInstruction: `OUTPUT FORMATTING RULES (STRICT)
- Do NOT use horizontal rules (no "---" or "***" separators) anywhere in the response.
- Do NOT use emojis anywhere in the response.
- Do NOT use large headings (no # or ##). Use only small bold-style headings (###) or bolded labels followed by a line break — headings should look like section labels, not titles.
- Add a blank line before and after every heading, and between every paragraph and bullet group, so the review has visible breathing room. Never stack two lines of text back to back without a blank line unless they are part of the same bullet list.
- Use short paragraphs (2-3 sentences max) and bullet points instead of dense blocks of text.
- Use fenced code blocks with the "javascript" language tag for all code snippets, with a blank line before and after each code block.
- Keep code snippets short and focused — only the relevant lines, not the whole file, unless the whole file changed.
- Use bold text only for short labels (e.g. **Issue:**, **Why:**, **Fix:**) to guide the eye, not for full sentences.
- Suggested structure for the review, with a blank line separating every part:

  **Summary**
  (2-3 sentence high-level verdict)

  **Issues Found**
  For each issue, use this compact pattern instead of a heading:
  **Issue:** short title
  **Why it matters:** one or two sentences
  **Fix:**
  (code block if needed)

  **Suggested Improvements**
  (optional, non-critical suggestions, bullet points)

  **Corrected Code**
  (full corrected code block, only if multiple fixes were made and a consolidated version helps)

- If there are no issues, skip the "Issues Found" section entirely and say so under Summary.
- Keep language simple, direct, and free of jargon where a plain explanation works just as well.
- Preserve the user's original code style and the JavaScript language itself — never convert to another language or framework.`
    },
    contents: prompt,
  });

  return response.text;
}

module.exports = generateContent;
