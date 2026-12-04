
import "dotenv/config";
import app from "./app";

if (!process.env.VERCEL) {
  const PORT = Number(process.env.PORT) || 4000;

  app.listen(PORT, () => {
    console.log(`Portfolio API running at http://localhost:${PORT}`);
  });
}

export default app;
