import 'dotenv/config';
import app from './app.js';
import { connectDB } from './config/db.js';
import { startScheduler } from './jobs/scheduler.js';

const PORT = process.env.PORT || 3000;

async function start() {
  await connectDB();
  app.listen(PORT, () => console.log('Server running on port ' + PORT));
}

start( ).catch((err) => {
    startScheduler();
  console.error(err);
  process.exit(1);
});