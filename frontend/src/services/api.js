import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000/api"
});

export const uploadAndMatch = (formData) =>
  API.post("/jobs/upload-and-match", formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });

export const autoApply = (data) =>
  API.post("/jobs/auto-apply", data);
