import { applyToJob } from "../services/automation.service.js";
import path from "path";

export const autoApplyController = async (req, res) => {
  try {
    const { job, profile, coverLetter } = req.body;

    // Use a dummy file that exists since we don't have user PDF streaming mapped to disk natively yet
    const dummyResumePath = path.resolve("./package.json");

    await applyToJob(job, profile, coverLetter, dummyResumePath);

    res.json({ message: "Application submitted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
