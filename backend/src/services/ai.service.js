import axios from "axios";
import FormData from "form-data";

const AI_BASE_URL = "http://127.0.0.1:8000";

export const matchJobs = async (profileText, jobs) => {
  try {
    const response = await axios.post(`${AI_BASE_URL}/api/ai/match`, {
      profile_text: profileText,
      jobs: jobs
    });

    return response.data;
  } catch (error) {
    console.error("AI Service Error:", error.response?.data || error.message);
    throw new Error("AI service failed");
  }
};

export const parseResume = async (fileBuffer) => {
  try {
    const formData = new FormData();
    formData.append("file", fileBuffer, "resume.pdf");

    const response = await axios.post(
      `${AI_BASE_URL}/api/ai/parse-pdf`,
      formData,
      {
        headers: formData.getHeaders(),
      }
    );

    return response.data;
  } catch (error) {
    console.error("Parse PDF Error:", error.response?.data || error.message);
    throw new Error("PDF parsing failed");
  }
};