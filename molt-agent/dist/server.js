import express from "express";
import { getAgentMe } from "./moltbook.js";
const app = express();
app.get("/health", async (_req, res) => {
    const apiKey = process.env.MOLTBOOK_API_KEY;
    if (!apiKey)
        return res.status(500).json({ ok: false, error: "MOLTBOOK_API_KEY missing" });
    try {
        const me = await getAgentMe(apiKey);
        return res.json({ ok: true, me });
    }
    catch (e) {
        return res.status(502).json({ ok: false, error: e?.message ?? String(e) });
    }
});
const port = Number(process.env.PORT ?? 8080);
app.listen(port, () => console.log(`listening on :${port}`));
