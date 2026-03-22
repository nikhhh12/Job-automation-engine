import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { scrapeJobs } from './scraper';
import { applyToJob } from './applier';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

app.post('/api/automation/scrape', async (req, res) => {
  try {
    const { keyword, location } = req.body;
    const jobs = await scrapeJobs(keyword, location);
    res.json({ jobs });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/automation/apply', async (req, res) => {
  try {
    const { url, profile, coverLetter } = req.body;
    // Execute browser automation
    const result = await applyToJob(url, profile, coverLetter);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Automation Engine running on port ${PORT}`);
});
