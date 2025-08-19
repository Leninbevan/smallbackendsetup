import "dotenv/config";
import { createApp } from "./app.js";
import { connectToDatabase } from "./config/db.js";

const port = process.env.PORT || 5000;

async function start() {
  try {
    await connectToDatabase(process.env.MONGO_URI);
    const app = createApp();
    app.listen(port, () => {
      console.log(`Server listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

start();

