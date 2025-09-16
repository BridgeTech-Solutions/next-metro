import express from "express";
import morgan from "morgan";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(morgan(':method :url :status :response-time ms'));

app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

function nextArrival(now = new Date(), headwayMin = 3) {
  const tz = "Europe/Paris";

  const toHM = (d) =>
    String(d.getHours()).padStart(2, "0") + ":" + String(d.getMinutes()).padStart(2, "0");

  const start = new Date(now); start.setHours(5, 30, 0, 0);   // 05:30
  const end = new Date(now);   end.setHours(1, 15, 0, 0);     // 01:15
  const lastWindow = new Date(now); lastWindow.setHours(0, 45, 0, 0); // 00:45

  if (now < start || now > end) {
    return { service: "closed", tz };
  }

  const next = new Date(now.getTime() + headwayMin * 60 * 1000);

  return {
    nextArrival: toHM(next),
    isLast: now >= lastWindow,
    headwayMin,
    tz,
  };
}

app.get("/next-metro", (req, res) => {
  const { station } = req.query;
  if (!station) {
    return res.status(400).json({ error: "missing station" });
  }

  const data = nextArrival(new Date());

  if (data.service === "closed") {
    return res.status(200).json({ service: "closed" });
  }

  res.status(200).json({
    station,
    line: "M1",  
    ...data
  });
});

app.use((req, res) => {
  res.status(404).json({ error: "not found" });
});

app.listen(PORT, () => {
  console.log(`🚇 Dernier Metro API running on port ${PORT}`);
});
