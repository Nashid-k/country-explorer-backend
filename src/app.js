import express from "express";
import cors from "cors";
import countryRoutes from "./routes/countryRoutes.js";

const app = express();
const clientUrl = process.env.CLIENT_URL || "http://localhost:5173";

app.use(cors({ origin: clientUrl }));
app.use(express.json());
app.use("/api/countries", countryRoutes);

export default app;
