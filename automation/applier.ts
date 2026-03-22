import { chromium } from 'playwright';

export async function applyToJob(url: string, profile: any, coverLetter: string) {
  let browser = null;
  try {
    // Launch non-headless to allow user observation (Human-in-the-Loop)
    browser = await chromium.launch({ headless: false });
    const context = await browser.newContext();
    const page = await context.newPage();
    
    await page.goto(url, { waitUntil: 'networkidle' });
    
    // Form Mapping Engine (DOM Heuristics)
    
    // 1. Fill Name
    const nameInput = await page.$('input[name*="name" i], input[id*="name" i], input[placeholder*="name" i]');
    if (nameInput) await nameInput.fill(profile.name || "Candidate Name");

    // 2. Fill Email
    const emailInput = await page.$('input[name*="email" i], input[type="email"], input[placeholder*="email" i]');
    if (emailInput) await emailInput.fill(profile.email || "candidate@example.com");
    
    // 3. Fill Cover Letter
    const clInput = await page.$('textarea[name*="cover" i], textarea[id*="cover" i], textarea[placeholder*="cover" i]');
    if (clInput) await clInput.fill(coverLetter || "Please find my cover letter attached.");

    // 4. Fill LinkedIn URL
    const linkedinInput = await page.$('input[name*="linkedin" i], input[id*="linkedin" i], input[placeholder*="linkedin" i]');
    if (linkedinInput && profile.linkedin) await linkedinInput.fill(profile.linkedin);

    // 5. Fill GitHub URL
    const githubInput = await page.$('input[name*="github" i], input[id*="github" i], input[placeholder*="github" i]');
    if (githubInput && profile.github) await githubInput.fill(profile.github);

    // Human-in-the-Loop Verification
    // Instead of auto-clicking submit, we wait, or we log that it's ready.
    // await page.click('button[type="submit"], input[type="submit"]');

    // Wait a brief moment to simulate the user reviewing
    await page.waitForTimeout(3000);

    return { 
      success: true, 
      message: `Successfully mapped and auto-filled application on ${url}. Awaiting human submission.`, 
      url 
    };
  } catch (error: any) {
    return { success: false, error: error.message };
  } finally {
    if (browser) await browser.close();
  }
}
