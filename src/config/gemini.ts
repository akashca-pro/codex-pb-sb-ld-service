import { VertexAI } from "@google-cloud/vertexai";

const projectId = process.env.GCP_PROJECT_ID!;
const location = process.env.GCP_LOCATION || "us-central1";

const vertexAI = new VertexAI({ project: projectId, location });
const model = vertexAI.getGenerativeModel({ model: "gemini-2.0-flash-001" });

export default model;
