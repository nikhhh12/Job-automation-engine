import { matchJobs, parseResume } from "../services/ai.service.js";
import { getAllJobs } from "../services/job.service.js";

export const matchJobsController = async (req, res) => {
  try {
    const { profileText, jobs } = req.body;

    const result = await matchJobs(profileText, jobs);

    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const uploadAndMatchController = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    // Step 1: Parse resume
    const parseResult = await parseResume(req.file.buffer);
    const profileText = parseResult.text;

    // Step 2: Use DB Jobs
    const dbJobs = await getAllJobs();

    const formattedJobs = dbJobs.map(job => ({
      text: job.description
    }));

    // Step 3: Match
    const matches = await matchJobs(profileText, formattedJobs);

    // Map Results Back
    const enrichedMatches = (matches.matches || matches).map(match => ({
      ...match,
      job: dbJobs[match.job_id]
    }));

    res.json({
      extracted_text: profileText,
      matches: enrichedMatches,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: err.message });
  }
};