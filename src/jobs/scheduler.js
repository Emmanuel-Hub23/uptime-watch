import cron from 'node-cron';
import Site from '../models/Site.js';
import { checkSite } from '../services/checker.js';

export function startScheduler() {
  const schedule = process.env.CHECK_CRON || '*/5 * * * *';

  cron.schedule(schedule, async () => {
    const sites = await Site.find();
    console.log('Checking ' + sites.length + ' site(s)...');
    await Promise.allSettled(sites.map((site) => checkSite(site)));
  });

  console.log('Scheduler started: ' + schedule);
}