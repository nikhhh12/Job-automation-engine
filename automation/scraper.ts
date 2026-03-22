import { chromium, Browser } from 'playwright';

export interface JobListing {
  id: string;
  title: string;
  company: string;
  location: string;
  description: string;
  url: string;
  source: string;
}

export async function scrapeJobs(keyword: string, location: string): Promise<JobListing[]> {
  let browser: Browser | null = null;
  const jobs: JobListing[] = [];
  
  try {
    browser = await chromium.launch({ headless: true });
    const context = await browser.newContext({
      userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
    });
    const page = await context.newPage();
    
    // Using RemoteOK as a reliable scraping target without heavy login/captcha walls
    const searchUrl = `https://remoteok.com/remote-${encodeURIComponent(keyword)}-jobs`;
    await page.goto(searchUrl, { waitUntil: 'domcontentloaded', timeout: 30000 });
    
    // Find job rows
    const jobElements = await page.locator('tr.job').all();
    
    for (const el of jobElements.slice(0, 5)) { // limit to 5 for efficiency
      try {
        const title = await el.locator('h2[itemprop="title"]').innerText();
        const company = await el.locator('h3[itemprop="name"]').innerText();
        const urlPath = await el.getAttribute('data-url');
        const url = `https://remoteok.com${urlPath}`;
        
        jobs.push({
          id: `job-${Date.now()}-${Math.floor(Math.random()*1000)}`,
          title: title.trim(),
          company: company.trim(),
          location: 'Remote',
          description: `Remote ${title.trim()} at ${company.trim()}. Visit ${url} for full details.`, 
          url: url,
          source: 'RemoteOK'
        });
      } catch (e) {
        console.warn('Error extracting a job row:', e);
      }
    }
  } catch (error) {
    console.error('Scraping error:', error);
  } finally {
    if (browser) await browser.close();
  }
  
  return jobs;
}
