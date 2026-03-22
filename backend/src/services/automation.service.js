import { chromium } from "playwright";

export const applyToJob = async (job, profile, coverLetter, resumePath) => {
  const browser = await chromium.launch({ headless: false });
  const context = await browser.newContext();
  const page = await context.newPage();

  try {
    await page.goto(job.url, { waitUntil: 'networkidle' });

    // Fill common fields robustly using heuristics
    const nameInput = await page.$('input[name*="name" i], input[id*="name" i], input[placeholder*="name" i]');
    if (nameInput) await nameInput.fill(profile?.name || "John Doe");

    const emailInput = await page.$('input[name*="email" i], input[type="email"], input[placeholder*="email" i]');
    if (emailInput) await emailInput.fill(profile?.email || "candidate@example.com");

    // Upload resume safely
    const fileInput = await page.$('input[type="file"]');
    if (fileInput) {
      await fileInput.setInputFiles(resumePath).catch(err => console.warn("Failed to set file", err));
    }

    // Fill cover letter
    const textarea = await page.$('textarea[name*="cover" i], textarea[placeholder*="cover" i], textarea');
    if (textarea) {
      await textarea.fill(coverLetter || "Attached please find my profile for consideration.");
    }

    // WAIT for human confirmation
    console.log(`\n[Auto-Apply] Filled form for ${job.url}. Review manually.`);
    console.log("Press Enter strictly returning in terminal to submit...");
    
    await new Promise(resolve => process.stdin.once("data", resolve));

    // Submit form
    const submitBtn = await page.$('button[type="submit"], input[type="submit"]');
    if (submitBtn) {
      await submitBtn.click();
      console.log("Application Sent!");
    } else {
      console.log("Submit button not found, please submit manually.");
    }
  } catch (error) {
    console.error("Automation Service Error:", error.message);
    throw error;
  } finally {
    await browser.close().catch(e => {});
  }
};
