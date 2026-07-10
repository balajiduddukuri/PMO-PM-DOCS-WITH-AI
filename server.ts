import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Google GenAI on the server with recommended setup and User-Agent
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// Configure JSON body parser with comfortable limits for large documents
app.use(express.json({ limit: "10mb" }));

// AI Assistant endpoint
app.post("/api/ai/document-assist", async (req, res) => {
  try {
    const { action, template, additionalPrompt } = req.body;

    if (!template) {
      return res.status(400).json({ error: "No template data provided" });
    }

    if (!apiKey) {
      return res.status(500).json({ 
        error: "GEMINI_API_KEY environment variable is not configured. Please define it in your Secrets settings." 
      });
    }

    const modelName = "gemini-3.5-flash";

    if (action === "generate-dummy") {
      // Build dynamic metadata properties to match the exact keys of the active template
      const metadataProperties: Record<string, any> = {};
      const metadataKeys = Object.keys(template.metadata || {});
      for (const key of metadataKeys) {
        metadataProperties[key] = { 
          type: Type.STRING, 
          description: `Realistic, detailed dummy text value for administrative metadata field: ${key}` 
        };
      }

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          metadata: {
            type: Type.OBJECT,
            properties: metadataProperties,
            required: metadataKeys
          },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "ID matching the section." },
                content: { type: Type.STRING, description: "Enriched text content for text-type sections. Provide 2-3 detailed paragraphs with complete project specific data. Do not include placeholder brackets." },
                tableRows: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  description: "For table-type sections, list of rows populated with detailed, relevant, non-empty cells. Cell structure must map to the headers."
                }
              },
              required: ["id"]
            }
          }
        },
        required: ["metadata", "sections"]
      };

      const systemInstruction = "You are an expert PMO Director. Generate comprehensive, realistic project data for the PMBOK templates, aligned with PMBOK 7 foundations and PMBOK 8-era practices (2026).";
      const prompt = `Generate comprehensive, realistic project data for the PMI PMO Template: "${template.title}" (Code: ${template.code}). Ensure consistency with PMBOK 7 foundations and PMBOK 8-era practices (2026).

Current Document Structure:
${JSON.stringify(template, null, 2)}

Instructions:
1. Provide highly specific, professional, and detailed narratives. Assume a complex enterprise project environment (such as an offshore delivery center setup, a clinical device transition, or a global cloud migration).
2. Do NOT use brackets like "[Insert Name]" or generic text like "Lorem Ipsum". Everything must look like a real, completed, audit-ready document.
3. If a section is "text", write extensive realistic paragraphs. If a section is "table", provide detailed rows that match the headers.
${additionalPrompt ? `User custom guidance: ${additionalPrompt}` : ""}

Return the results matching the requested JSON schema.`;

      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.7,
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("Empty response from Gemini model");
      }
      return res.json(JSON.parse(resultText));

    } else if (action === "suggest-improvements") {
      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          overallFeedback: { 
            type: Type.STRING, 
            description: "A summary review and assessment of the current document quality and completeness." 
          },
          sections: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                id: { type: Type.STRING, description: "The section ID." },
                feedback: { type: Type.STRING, description: "Actionable critque/feedback on how this section could be improved to meet high standards." },
                improvedContent: { type: Type.STRING, description: "Fully rewritten, highly professional version of the section text. Only for text sections." },
                improvedTableRows: {
                  type: Type.ARRAY,
                  items: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING }
                  },
                  description: "Fully updated and enriched rows for table sections."
                }
              },
              required: ["id", "feedback"]
            }
          }
        },
        required: ["overallFeedback", "sections"]
      };

      const systemInstruction = "You are a Senior PMBOK Consultant. Analyze project documents and suggest improvements aligned with PMBOK 7 foundations and PMBOK 8-era practices (2026).";
      const prompt = `Analyze the following project management template and suggest content improvements to make it look highly professional, thorough, and robust, aligned with PMBOK 7 foundations and PMBOK 8-era practices (2026).

Template: "${template.title}" (Code: ${template.code})
Current Data:
${JSON.stringify(template, null, 2)}

Instructions:
1. For each section, provide clear feedback explaining gaps or improvements (e.g. lack of measurable metrics, risk quantification, systems thinking alignment).
2. Provide a fully rewritten, highly professional and detailed "improved version" of the content or table rows. Do not use placeholders.
${additionalPrompt ? `User custom guidance: ${additionalPrompt}` : ""}

Return the results matching the requested JSON schema.`;

      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.7,
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("Empty response from Gemini model");
      }
      return res.json(JSON.parse(resultText));

    } else if (action === "check-pmbok") {
      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          overallScore: { 
            type: Type.INTEGER, 
            description: "A numerical compliance alignment score from 0 (poor) to 100 (fully compliant)." 
          },
          pmbokSummary: { 
            type: Type.STRING, 
            description: "A thorough evaluation summarizing how this document supports PMBOK 7th edition performance domains and principles." 
          },
          findings: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                principle: { type: Type.STRING, description: "Name of the PMBOK 7 Principle (e.g. Stewardship, Tailoring, Value, Systems Thinking)" },
                alignment: { 
                  type: Type.STRING, 
                  description: "How well aligned the content is.",
                  enum: ["aligned", "partially-aligned", "gap"]
                },
                critique: { type: Type.STRING, description: "Detailed critique pointing out strengths and gaps." },
                recommendation: { type: Type.STRING, description: "Concrete recommendation to improve alignment." }
              },
              required: ["principle", "alignment", "critique", "recommendation"]
            }
          }
        },
        required: ["overallScore", "pmbokSummary", "findings"]
      };

      const systemInstruction = "You are an official PMI Audit Assessor specializing in PMBOK 7 foundations and PMBOK 8-era practices (2026).";
      const prompt = `Review the following document and perform a comprehensive alignment audit against PMBOK 7 foundations and PMBOK 8-era practices (2026).

Template: "${template.title}" (Code: ${template.code})
Current Data:
${JSON.stringify(template, null, 2)}

Instructions:
1. Rate the document's PMBOK 7 alignment (0-100).
2. Evaluate alignment for at least 4 key principles relevant to this template type. Provide detailed critiques and recommendation guidelines.
${additionalPrompt ? `User custom guidance: ${additionalPrompt}` : ""}

Return the results matching the requested JSON schema.`;

      const response = await ai.models.generateContent({
        model: modelName,
        contents: prompt,
        config: {
          systemInstruction,
          responseMimeType: "application/json",
          responseSchema,
          temperature: 0.2,
        }
      });

      const resultText = response.text;
      if (!resultText) {
        throw new Error("Empty response from Gemini model");
      }
      return res.json(JSON.parse(resultText));

    } else {
      return res.status(400).json({ error: "Invalid action type" });
    }

  } catch (error: any) {
    console.error("AI Assistant Error:", error);
    res.status(500).json({ 
      error: error.message || "An unexpected error occurred while communicating with the Gemini API." 
    });
  }
});

// Serve frontend assets using Vite middleware in development, static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
