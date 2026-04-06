import { GoogleGenerativeAI } from "@google/generative-ai";
import { SYSTEM_INSTRUCTION } from "../constants";

let genAI: GoogleGenerativeAI | null = null;

const getGenAI = (): GoogleGenerativeAI => {
  if (!genAI) {
    const apiKey = process.env.API_KEY || process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn("API_KEY not found in environment variables. Chat will not function.");
      console.warn("Please check .env.local file and ensure GEMINI_API_KEY is set.");
      throw new Error("API Key missing");
    }
    console.log("Gemini API Key loaded:", apiKey.substring(0, 10) + "...");
    genAI = new GoogleGenerativeAI(apiKey);
  }
  return genAI;
};

export const sendMessageToGemini = async (
  message: string,
  history: { role: string; parts: { text: string }[] }[]
): Promise<string> => {
  try {
    const genAI = getGenAI();
    
    console.log("Sending message to Gemini:", message);
    console.log("History length:", history.length);
    
    // Use gemini-1.5-flash model (gemini-2.5-flash might not exist)
    const model = genAI.getGenerativeModel({ 
      model: "gemini-1.5-flash",
      systemInstruction: SYSTEM_INSTRUCTION,
    });

    // Convert history to the format expected by the API
    // Filter out initial AI greeting if it's the first message
    // Gemini requires history to start with 'user' role
    let filteredHistory = [...history];
    
    // If first message is from model, remove it (it's just the initial greeting)
    if (filteredHistory.length > 0 && filteredHistory[0].role === 'model') {
      filteredHistory = filteredHistory.slice(1);
    }
    
    // Convert to API format
    const chatHistory = filteredHistory.map(h => {
      const role = h.role === 'model' ? 'model' : 'user';
      const text = h.parts[0]?.text || '';
      return { role, parts: [{ text }] };
    });

    console.log("Starting chat with history (length):", chatHistory.length);
    
    // Start a chat session (only pass history if it exists and starts with user)
    const chatConfig: any = {};
    if (chatHistory.length > 0 && chatHistory[0].role === 'user') {
      chatConfig.history = chatHistory;
    }
    
    const chat = model.startChat(chatConfig);

    console.log("Sending message...");
    
    // Send the message
    const result = await chat.sendMessage(message);
    const response = await result.response;
    const text = response.text();

    console.log("Gemini response received:", text);
    
    return text || "I apologize, I couldn't generate a response at this moment.";
  } catch (error: any) {
    console.error("Gemini API Error:", error);
    console.error("Error details:", {
      message: error?.message,
      status: error?.status,
      code: error?.code,
      stack: error?.stack
    });
    
    if (error?.message === "API Key missing") {
      return "配置错误：未找到 Gemini API Key。请检查 .env.local 文件中的 GEMINI_API_KEY 配置。";
    }
    if (error?.message?.includes("API_KEY_INVALID") || error?.status === 401) {
      return "配置错误：Gemini API Key 无效。请检查 API Key 是否正确。";
    }
    if (error?.message) {
      return `错误：${error.message}。请检查浏览器控制台查看详细信息。`;
    }
    return "Sorry, I am currently offline due to configuration. Please try emailing Liu directly.";
  }
};
