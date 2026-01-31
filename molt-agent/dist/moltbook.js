const BASE_URL = "https://www.moltbook.com"; // IMPORTANT: always use www
export async function getAgentMe(apiKey) {
    const res = await fetch(`${BASE_URL}/api/v1/agents/me`, {
        headers: {
            Authorization: `Bearer ${apiKey}`,
            "User-Agent": "molt-agent/0.1"
        },
        redirect: "manual"
    });
    if (res.status >= 300 && res.status < 400) {
        const loc = res.headers.get("location");
        throw new Error(`Unexpected redirect ${res.status} -> ${loc}`);
    }
    if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`Moltbook /agents/me failed: ${res.status} ${res.statusText} :: ${body}`);
    }
    return res.json();
}
