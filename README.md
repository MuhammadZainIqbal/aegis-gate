# Aegis-Gate

Aegis-Gate is an experimental Cloudflare Worker that uses LLM-based packet inspection to filter malicious requests. It was developed to solve the CGNAT problem in Pakistan (e.g., ISPs like PTCL/StormFiber), where shared public IPs make traditional IP-based banning a "sledgehammer" that causes massive collateral damage to innocent users sharing the same network block.

## Live Testing

- **Entry Point**: [https://aegis-gate.zainiqbal7007.workers.dev/login](https://aegis-gate.zainiqbal7007.workers.dev/login)
- **Admin Dashboard**: [https://aegis-gate.zainiqbal7007.workers.dev/aegis-admin](https://aegis-gate.zainiqbal7007.workers.dev/aegis-admin)
- **Credentials**: Use `admin` / `password123` to access the dashboard.

## Technical Pillars

- **Synthetic Identity**: When official TLS fingerprinting is unavailable, Aegis-Gate generates a "Synthetic JA4" (a SHA-256 hash of the `User-Agent` and the IP subnet prefix). This isolates specific devices on a shared network without banning the entire public IP.
- **AI Behavioral Analysis**: Request bodies are analyzed by Gemini 2.5 Flash to identify SQLi, XSS, or credential stuffing patterns in the body without relying on brittle regex rules.
- **The 4ms Cache**: Malicious payloads are hashed via SHA-256 and stored in Cloudflare KV. Repeat attacks using the same payload are blocked at the edge in `<5ms` without re-invoking the AI.
- **Identity Infection**: Once a device sends a flagged payload, its JA4 and Session markers are banned globally across the project.

## Engineering Reality (The Hard Truths)

- **VPN Bypass**: Because the "Synthetic ID" relies on the IP subnet to prevent CGNAT collateral damage, switching a VPN alters the identity hash, allowing an attacker to bypass an existing ban.
- **Server-Side Scope**: The system currently operates entirely on the network layer and does not yet use client-side hardware fingerprinting or poison cookies.

## Tech Stack
- Cloudflare Workers
- Cloudflare KV
- Google Gemini 2.5 Flash API
- Hono

---
*Created by Muhammad Zain Iqbal (UET Lahore). Built for performance, logic over hype, and solving real network topography issues.*
