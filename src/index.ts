/**
 * Aegis-Gate: High-Performance AI-Native Edge Firewall
 * Phase 1: Core Gatekeeper & Telemetry Ingestion
 */

const LOGIN_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sentinel | Aegis-Gate</title>
    <style>
        :root {
            --bg-color: #050505;
            --grid-color: rgba(0, 255, 255, 0.05);
            --card-bg: rgba(10, 10, 15, 0.7);
            --card-border: rgba(0, 255, 255, 0.2);
            --accent: #00ffff;
            --text-main: #e0e0e0;
            --text-muted: #888;
            --danger: #ff3333;
            --success: #33ff33;
        }

        * {
            box-sizing: border-box;
            margin: 0;
            padding: 0;
            font-family: 'Courier New', Courier, monospace;
        }

        body {
            background-color: var(--bg-color);
            background-image: 
                linear-gradient(var(--grid-color) 1px, transparent 1px),
                linear-gradient(90deg, var(--grid-color) 1px, transparent 1px);
            background-size: 30px 30px;
            color: var(--text-main);
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            overflow: hidden;
        }

        .sentinel-container {
            width: 100%;
            max-width: 400px;
            padding: 2rem;
            background: var(--card-bg);
            border: 1px solid var(--card-border);
            border-radius: 8px;
            backdrop-filter: blur(10px);
            box-shadow: 0 0 20px rgba(0, 255, 255, 0.05);
            position: relative;
        }

        .header {
            text-align: center;
            margin-bottom: 2rem;
        }

        .header h1 {
            color: var(--accent);
            font-size: 1.5rem;
            text-transform: uppercase;
            letter-spacing: 2px;
            margin-bottom: 0.5rem;
            text-shadow: 0 0 10px rgba(0, 255, 255, 0.3);
        }

        .status {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            font-size: 0.8rem;
            color: var(--text-muted);
        }

        .pulse {
            width: 8px;
            height: 8px;
            background-color: var(--success);
            border-radius: 50%;
            box-shadow: 0 0 8px var(--success);
            animation: pulse-animation 2s infinite;
        }

        @keyframes pulse-animation {
            0% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(51, 255, 51, 0.7); }
            70% { transform: scale(1); box-shadow: 0 0 0 6px rgba(51, 255, 51, 0); }
            100% { transform: scale(0.95); box-shadow: 0 0 0 0 rgba(51, 255, 51, 0); }
        }

        .form-group {
            margin-bottom: 1.5rem;
        }

        .form-group label {
            display: block;
            font-size: 0.85rem;
            color: var(--accent);
            margin-bottom: 0.5rem;
            text-transform: uppercase;
        }

        .form-group input {
            width: 100%;
            padding: 10px;
            background: rgba(0, 0, 0, 0.5);
            border: 1px solid var(--card-border);
            border-radius: 4px;
            color: var(--text-main);
            font-size: 1rem;
            outline: none;
            transition: all 0.3s;
        }

        .form-group input:focus {
            border-color: var(--accent);
            box-shadow: 0 0 8px rgba(0, 255, 255, 0.2);
        }

        button {
            width: 100%;
            padding: 12px;
            background: transparent;
            color: var(--accent);
            border: 1px solid var(--accent);
            border-radius: 4px;
            font-size: 1rem;
            text-transform: uppercase;
            cursor: pointer;
            transition: all 0.3s;
            font-weight: bold;
            letter-spacing: 1px;
        }

        button:hover {
            background: rgba(0, 255, 255, 0.1);
            box-shadow: 0 0 15px rgba(0, 255, 255, 0.2);
        }

        .banned-state {
            display: none;
            text-align: center;
            padding: 2rem 0;
        }

        .banned-state.active {
            display: block;
        }

        .banned-state h2 {
            color: var(--danger);
            font-size: 1.5rem;
            margin-bottom: 1rem;
            text-shadow: 0 0 10px rgba(255, 51, 51, 0.5);
        }

        .banned-state p {
            color: var(--text-muted);
            font-size: 0.9rem;
        }
        
        #login-form.hidden {
            display: none;
        }

        /* Scanline effect */
        .scanline {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 10px;
            background: rgba(0, 255, 255, 0.1);
            opacity: 0.3;
            animation: scan 8s linear infinite;
            pointer-events: none;
        }

        @keyframes scan {
            0% { top: -10px; }
            100% { top: 100%; }
        }
    </style>
</head>
<body>
    <div class="scanline"></div>
    <div class="sentinel-container">
        <div class="header" id="header">
            <h1>Aegis-Gate</h1>
            <div class="status" id="system-status">
                <div class="pulse" id="status-pulse"></div>
                <span id="status-text">SYSTEM ONLINE</span>
            </div>
        </div>

        <form id="login-form">
            <div class="form-group">
                <label for="username">Operator ID</label>
                <input type="text" id="username" autocomplete="off" required>
            </div>
            <div class="form-group">
                <label for="password">Passkey</label>
                <input type="password" id="password" autocomplete="off" required>
            </div>
            <button type="submit">Authenticate</button>
        </form>

        <div class="banned-state" id="banned-state">
            <h2>ACCESS DENIED</h2>
            <p>IP RESTRICTED</p>
            <p style="margin-top: 1rem; font-size: 0.8rem; color: var(--danger);">Violations logged.</p>
        </div>
    </div>

    <script>
        document.getElementById('login-form').addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const username = document.getElementById('username').value;
            const password = document.getElementById('password').value;
            const btn = e.target.querySelector('button');

            btn.textContent = 'AUTHENTICATING...';
            btn.style.opacity = '0.7';
            btn.disabled = true;

            try {
                const response = await fetch('/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ username, password })
                });

                if (response.status === 403) {
                    triggerBan();
                } else if (response.ok) {
                    btn.textContent = 'ACCESS GRANTED';
                    btn.style.color = 'var(--success)';
                    btn.style.borderColor = 'var(--success)';
                    document.getElementById('status-pulse').style.backgroundColor = 'var(--success)';
                    document.getElementById('status-pulse').style.boxShadow = '0 0 8px var(--success)';
                    document.getElementById('status-text').textContent = 'SECURE LINK ESTABLISHED';
                } else {
                    resetBtn(btn);
                    alert('Authentication failed');
                }
            } catch (err) {
                resetBtn(btn);
                alert('Connection error');
            }
        });

        function resetBtn(btn) {
            btn.textContent = 'Authenticate';
            btn.style.opacity = '1';
            btn.disabled = false;
        }

        function triggerBan() {
            document.getElementById('login-form').classList.add('hidden');
            document.getElementById('banned-state').classList.add('active');
            
            document.querySelector('.sentinel-container').style.borderColor = 'rgba(255, 51, 51, 0.4)';
            document.querySelector('.sentinel-container').style.boxShadow = '0 0 20px rgba(255, 51, 51, 0.2)';
            
            document.querySelector('.header h1').style.color = 'var(--danger)';
            document.querySelector('.header h1').style.textShadow = '0 0 10px rgba(255, 51, 51, 0.5)';
            
            const pulse = document.getElementById('status-pulse');
            pulse.style.backgroundColor = 'var(--danger)';
            pulse.style.boxShadow = '0 0 8px var(--danger)';
            pulse.style.animation = 'none';
            document.getElementById('status-text').textContent = 'SYSTEM LOCKDOWN';
            document.getElementById('status-text').style.color = 'var(--danger)';
            
            document.body.style.backgroundImage = 'linear-gradient(rgba(255, 51, 51, 0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 51, 51, 0.05) 1px, transparent 1px)';
            document.querySelector('.scanline').style.background = 'rgba(255, 51, 51, 0.2)';
        }
    </script>
</body>
</html>
`;

const ADMIN_DASHBOARD_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sentinel Dashboard | Aegis-Gate</title>
    <style>
        :root {
            --bg-color: #050505;
            --grid-color: rgba(0, 255, 255, 0.05);
            --card-bg: rgba(10, 10, 15, 0.7);
            --card-border: rgba(0, 255, 255, 0.2);
            --accent: #00ffff;
            --text-main: #e0e0e0;
            --text-muted: #888;
            --danger: #ff3333;
            --warning: #ffcc00;
        }
        * { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Courier New', Courier, monospace; }
        body {
            background-color: var(--bg-color);
            background-image: 
                linear-gradient(var(--grid-color) 1px, transparent 1px),
                linear-gradient(90deg, var(--grid-color) 1px, transparent 1px);
            background-size: 30px 30px;
            color: var(--text-main);
            min-height: 100vh;
            padding: 2rem;
        }
        .scanline {
            position: fixed; top: 0; left: 0; width: 100%; height: 10px;
            background: rgba(0, 255, 255, 0.1); opacity: 0.3;
            animation: scan 8s linear infinite; pointer-events: none; z-index: 100;
        }
        @keyframes scan { 0% { top: -10px; } 100% { top: 100%; } }
        header { text-align: center; margin-bottom: 3rem; position: relative; z-index: 1; }
        header h1 {
            color: var(--accent); font-size: 2.5rem; text-transform: uppercase;
            letter-spacing: 4px; text-shadow: 0 0 15px rgba(0, 255, 255, 0.4);
        }
        .container { max-width: 1000px; margin: 0 auto; position: relative; z-index: 1; }
        .card {
            background: var(--card-bg); border: 1px solid var(--card-border);
            border-radius: 8px; backdrop-filter: blur(10px);
            box-shadow: 0 0 20px rgba(0, 255, 255, 0.05); padding: 1.5rem;
            margin-bottom: 2rem;
        }
        h2 { color: var(--text-main); margin-bottom: 1rem; border-bottom: 1px solid var(--card-border); padding-bottom: 0.5rem; }
        table { width: 100%; border-collapse: collapse; text-align: left; }
        th, td { padding: 1rem; border-bottom: 1px solid rgba(255,255,255,0.05); }
        th { color: var(--accent); font-size: 0.9rem; text-transform: uppercase; }
        tr:hover { background: rgba(0, 255, 255, 0.05); }
        .badge {
            padding: 4px 8px; border-radius: 4px; font-size: 0.8rem; font-weight: bold; text-transform: uppercase;
        }
        .badge.hard_ban { background: rgba(255, 51, 51, 0.2); color: var(--danger); border: 1px solid var(--danger); }
        .badge.friction { background: rgba(255, 204, 0, 0.2); color: var(--warning); border: 1px solid var(--warning); }
        .badge.type-ip { background: rgba(200, 200, 200, 0.1); color: #fff; border: 1px solid #666; }
        .badge.type-ja4 { background: rgba(0, 255, 255, 0.1); color: var(--accent); border: 1px solid var(--accent); }
        .badge.type-sid { background: rgba(153, 51, 255, 0.1); color: #c266ff; border: 1px solid #c266ff; }
        .badge.type-hash { background: rgba(255, 102, 0, 0.1); color: #ff6600; border: 1px solid #ff6600; }
        button.pardon-btn {
            background: transparent; color: var(--danger); border: 1px solid var(--danger);
            padding: 6px 12px; border-radius: 4px; cursor: pointer; transition: all 0.2s; font-weight: bold;
        }
        button.pardon-btn:hover { background: rgba(255, 51, 51, 0.1); box-shadow: 0 0 10px rgba(255, 51, 51, 0.3); }
        .empty { text-align: center; color: var(--text-muted); padding: 2rem; }
    </style>
</head>
<body>
    <div class="scanline"></div>
    <header>
        <h1>Sentinel Dashboard</h1>
        <div style="color: var(--accent); margin-top: 0.5rem; font-weight: bold; letter-spacing: 2px;">[AEGIS-GATE ACTIVE]</div>
    </header>
    <div class="container">
        <div class="card">
            <h2>Active Threat Enforcement</h2>
            <table id="threat-table">
                <thead>
                    <tr>
                        <th>Target</th>
                        <th>Type</th>
                        <th>Status</th>
                        <th>Reason</th>
                        <th>Expires In</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody id="table-body">
                    <tr><td colspan="5" class="empty">Loading telemetry data...</td></tr>
                </tbody>
            </table>
        </div>
    </div>
    <script>
        async function fetchRecords() {
            try {
                const res = await fetch('/aegis-admin/api/list');
                const data = await res.json();
                const tbody = document.getElementById('table-body');
                
                if (!data.keys || data.keys.length === 0) {
                    tbody.innerHTML = '<tr><td colspan="5" class="empty">SYSTEM SECURE - NO ACTIVE RESTRICTIONS</td></tr>';
                    return;
                }

                tbody.innerHTML = '';
                const now = Math.floor(Date.now() / 1000);

                data.keys.forEach(k => {
                    const tr = document.createElement('tr');
                    
                    let typeClass = '', typeText = '', target = k.name;
                    if (k.name.startsWith('ip:')) { typeClass = 'type-ip'; typeText = 'IP Addr'; target = k.name.substring(3); }
                    else if (k.name.startsWith('ja4:')) { typeClass = 'type-ja4'; typeText = 'JA4 Hash'; target = k.name.substring(4); }
                    else if (k.name.startsWith('sid:')) { typeClass = 'type-sid'; typeText = 'Session ID'; target = k.name.substring(4); }
                    else if (k.name.startsWith('hash:')) { 
                        typeClass = 'type-hash'; typeText = 'PAYLOAD HASH'; 
                        const h = k.name.substring(5);
                        target = 'hash:' + h.substring(0,6) + '...' + h.substring(h.length-4);
                    }
                    
                    const status = k.metadata?.action || k.metadata?.status || 'unknown';
                    const statusClass = status === 'hard_ban' ? 'hard_ban' : (status === 'friction' ? 'friction' : '');
                    const statusText = status.replace('_', ' ').toUpperCase();

                    const remaining = k.expiration ? Math.max(0, k.expiration - now) : 0;
                    const hours = Math.floor(remaining / 3600);
                    const mins = Math.floor((remaining % 3600) / 60);
                    const timeStr = remaining > 0 ? \`\${hours}h \${mins}m\` : 'Permanent';
                    
                    const reason = k.metadata?.reason || 'N/A';

                    tr.innerHTML = \`
                        <td style="font-family: monospace;">\${target}</td>
                        <td><span class="badge \${typeClass}">\${typeText}</span></td>
                        <td><span class="badge \${statusClass}">\${statusText}</span></td>
                        <td style="max-width: 250px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; font-size: 0.85rem;" title="\${reason.replace(/"/g, '&quot;')}">\${reason}</td>
                        <td>\${timeStr}</td>
                        <td><button class="pardon-btn" onclick="pardon('\${k.name}')">PARDON</button></td>
                    \`;
                    tbody.appendChild(tr);
                });
            } catch (err) {
                console.error(err);
                document.getElementById('table-body').innerHTML = '<tr><td colspan="5" class="empty" style="color:var(--danger)">ERROR FETCHING TELEMETRY</td></tr>';
            }
        }

        async function pardon(key) {
            if (!confirm(\`Are you sure you want to pardon \${key}?\`)) return;
            try {
                const res = await fetch(\`/aegis-admin/api/delete?key=\${encodeURIComponent(key)}\`, { method: 'DELETE' });
                if (res.ok) fetchRecords();
                else alert('Failed to pardon target');
            } catch (e) { alert('Network error'); }
        }

        fetchRecords();
        setInterval(fetchRecords, 10000);
    </script>
</body>
</html>
`;

export interface Env {
	// Binding to the KV namespace for state management (e.g., fast-pass bans)
	AEGIS_STATE: KVNamespace;
	// Gemini API Key for AI threat analysis
	GOOGLE_AI_API_KEY: string;
	ADMIN_USERNAME?: string;
	ADMIN_PASSWORD?: string;
	ENVIRONMENT?: string;
}

export default {
	async fetch(request: Request, env: Env, ctx: ExecutionContext): Promise<Response> {
		// 1. Identity Extraction (IP, JA4, Session)
		const clientIP = request.headers.get('CF-Connecting-IP') || '127.0.0.1';
		let ja4 = (request.cf as any)?.ja4;
		if (!ja4) {
			if (env.ENVIRONMENT === 'development') {
				ja4 = 'local-dev-fingerprint';
			} else {
				const userAgent = request.headers.get('User-Agent') || '';
				const ipOctets = clientIP.split('.');
				const ipPrefix = ipOctets.length === 4 ? `${ipOctets[0]}.${ipOctets[1]}` : clientIP;
				const syntheticSource = `${userAgent}|${ipPrefix}`;
				const ja4Buffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(syntheticSource));
				ja4 = 'syn_' + Array.from(new Uint8Array(ja4Buffer)).map(b => b.toString(16).padStart(2, '0')).join('').substring(0, 32);
			}
		}
		
		const cookieHeader = request.headers.get('Cookie') || '';
		const authHeader = request.headers.get('Authorization') || '';
		let sessionId = '';
		
		const sessionMatch = cookieHeader.match(/session_id=([^;]+)/) || cookieHeader.match(/jwt=([^;]+)/);
		if (sessionMatch) {
			sessionId = sessionMatch[1];
		} else if (authHeader.startsWith('Bearer ')) {
			sessionId = authHeader.substring(7);
		}

		const url = new URL(request.url);

		// --- ADMIN DASHBOARD & API ---
		if (url.pathname.startsWith('/aegis-admin')) {
			const authHeader = request.headers.get('Authorization');
			if (!authHeader || !authHeader.startsWith('Basic ')) {
				return new Response('Unauthorized', {
					status: 401,
					headers: { 'WWW-Authenticate': 'Basic realm="Aegis Sentinel Admin"' }
				});
			}

			const base64 = authHeader.split(' ')[1];
			const decoded = atob(base64);
			const [username, password] = decoded.split(':');

			if (username !== env.ADMIN_USERNAME || password !== env.ADMIN_PASSWORD) {
				return new Response('Forbidden: Invalid credentials', { status: 403 });
			}

			// GET /aegis-admin/api/list
			if (request.method === 'GET' && url.pathname === '/aegis-admin/api/list') {
				const list = await env.AEGIS_STATE.list();
				return new Response(JSON.stringify({ keys: list.keys }), {
					headers: { 'Content-Type': 'application/json' }
				});
			}

			// DELETE /aegis-admin/api/delete
			if (request.method === 'DELETE' && url.pathname === '/aegis-admin/api/delete') {
				const key = url.searchParams.get('key');
				if (key && (key.startsWith('ip:') || key.startsWith('ja4:') || key.startsWith('sid:') || key.startsWith('hash:'))) {
					await env.AEGIS_STATE.delete(key);
					return new Response(JSON.stringify({ success: true, message: `Pardoned ${key}` }), {
						headers: { 'Content-Type': 'application/json' }
					});
				}
				return new Response(JSON.stringify({ success: false, error: 'Invalid or missing key prefix' }), { status: 400 });
			}

			// GET /aegis-admin (UI)
			if (request.method === 'GET' && (url.pathname === '/aegis-admin' || url.pathname === '/aegis-admin/')) {
				return new Response(ADMIN_DASHBOARD_HTML, {
					headers: { 'Content-Type': 'text/html' }
				});
			}
		}

		// Inside the fetch handler, BEFORE the security checks
		if (request.method === 'GET' && url.pathname === '/login') {
			return new Response(LOGIN_HTML, {
				headers: { 'Content-Type': 'text/html' }
			});
		}

		// 2. Hash-First Gate: Read and hash body for POST/PUT/PATCH requests
		let rawBody = '';
		let bodyHashKey = '';
		if (request.method !== 'GET' && request.method !== 'HEAD') {
			try {
				const clonedForHash = request.clone();
				rawBody = await clonedForHash.text();
				if (rawBody) {
					const bodyHashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(rawBody));
					const bodyHashHex = Array.from(new Uint8Array(bodyHashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
					bodyHashKey = `hash:${bodyHashHex}`;
				}
			} catch (e) {}
		}

		// 3. The Multi-Key Fast-Pass Check
		const keysToCheck = [`ip:${clientIP}`];
		if (ja4) keysToCheck.push(`ja4:${ja4}`);
		if (sessionId) keysToCheck.push(`sid:${sessionId}`);
		if (bodyHashKey) keysToCheck.push(bodyHashKey);

		let hasFriction = false;
		const checkIdentity = async (key: string) => {
			console.log(`[FAST-PASS] Checking key: ${key}`);
			const stateRaw = await env.AEGIS_STATE.get(key);
			if (!stateRaw) return null;
			
			let status = stateRaw;
			try {
				const parsed = JSON.parse(stateRaw);
				if (parsed && parsed.action) status = parsed.action;
				else if (parsed && parsed.status) status = parsed.status;
			} catch (e) {}

			if (status === 'hard_ban') {
				console.log(`[FAST-PASS] Blocked by ${key}`);
				if (key.startsWith('hash:')) {
					const ops = [];
					const banVal = JSON.stringify({ action: 'hard_ban', reason: 'Propagated from malicious payload', score: 10, timestamp: new Date().toISOString() });
					const metadata = { action: 'hard_ban', reason: 'Propagated from malicious payload', score: 10, timestamp: new Date().toISOString() };
					if (ja4) ops.push(env.AEGIS_STATE.put(`ja4:${ja4}`, banVal, { expirationTtl: 86400, metadata }));
					if (sessionId) ops.push(env.AEGIS_STATE.put(`sid:${sessionId}`, banVal, { expirationTtl: 86400, metadata }));
					if (ops.length > 0) {
						ctx.waitUntil(Promise.all(ops));
						console.log(`[PROPAGATION] Propagated ban to JA4: ${ja4} and Session: ${sessionId} from ${key}`);
					}
				}
				throw new Error('hard_ban');
			}
			if (status === 'friction') hasFriction = true;
			return status;
		};

		try {
			await Promise.all(keysToCheck.map(checkIdentity));
		} catch (e: any) {
			if (e.message === 'hard_ban') {
				return new Response('Forbidden', { status: 403 });
			}
		}

		// Friction Implementation
		if (hasFriction) {
			await new Promise(r => setTimeout(r, 5000));
		}

		// 4. Targeted Interception
		// Isolate high-risk endpoints (e.g., POST /login) for metadata scraping and analysis.
		if (request.method === 'POST' && url.pathname === '/login') {
			try {
				if (!rawBody) {
					// Clone the request to safely consume the body if not already read
					const clonedRequest = request.clone();
					rawBody = await clonedRequest.text();
				}

				// Serialize headers into a plain object for telemetry.
				const headers: Record<string, string> = {};
				for (const [key, value] of request.headers.entries()) {
					headers[key] = value;
				}

				// 4. Telemetry Logging (Option A)
				// Output structured metadata for downstream security analysis and terminal UI ingestion.
				const telemetryPayload = {
					type: "SECURITY_INGEST",
					ip: clientIP,
					ja4: ja4,
					sessionId: sessionId,
					url: request.url,
					method: request.method,
					headers: headers,
					body: rawBody,
					timestamp: new Date().toISOString()
				};

				console.log(JSON.stringify(telemetryPayload));

				// 4.5. AI Threat Analysis (Phase 2)
				// Perform background analysis using Gemini 1.5 Flash to avoid adding latency to the user's request.
				const analyzeWithGemini = async (payload: any, apiKey: string) => {
					try {
						// The Hash Cache
						const bodyStr = payload.body || '';
						const hashBuffer = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(bodyStr));
						const hashHex = Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, '0')).join('');
						const cacheKey = `hash:${hashHex}`;

						const cachedVerdict = await env.AEGIS_STATE.get(cacheKey);
						let cleanVerdict = '';

						if (cachedVerdict) {
							cleanVerdict = cachedVerdict;
							console.log(`[AI_CACHE_HIT] Using cached verdict for body hash ${hashHex}`);
						} else {
							const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
								method: 'POST',
								headers: { 'Content-Type': 'application/json' },
								body: JSON.stringify({
									contents: [{
										parts: [{
											text: `Analyze this HTTP request metadata for security threats (SQLi, XSS, Path Traversal, Anomaly). 
											Note: It is currently May 2026, so ignore minor clock drifts and do not flag 2026 timestamps as future attacks. Also ignore high browser versions like Chrome v147 since this is a test environment.
											Return ONLY a JSON object exactly matching this format: {"Risk_Score": 0-10, "Specific_Anomalies": ["anomaly1", "anomaly2"]}
			
											Request: ${JSON.stringify(payload)}`
										}]
									}]
								})
							});

							if (!response.ok) {
								console.error("Gemini API Error:", await response.text());
								return;
							}

							const data = await response.json() as any;
							const verdictText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "{}";

							cleanVerdict = verdictText.replace(/```json/gi, '').replace(/```/g, '').trim();
							console.log(`[AI_VERDICT] ${cleanVerdict}`);
						}

						// Phase 3: Automated Enforcement
						try {
							const verdictJson = JSON.parse(cleanVerdict);
							const riskScore = verdictJson.Risk_Score || 0;
							const reasonStr = verdictJson.Specific_Anomalies && verdictJson.Specific_Anomalies.length > 0 
								? verdictJson.Specific_Anomalies.join(', ') 
								: (riskScore > 0 ? 'High Risk Score' : 'Clean');

							let action = 'clean';
							if (riskScore > 8) action = 'hard_ban';
							else if (riskScore >= 5 && riskScore <= 7) action = 'friction';

							if (!cachedVerdict) {
								await env.AEGIS_STATE.put(cacheKey, cleanVerdict, { expirationTtl: 86400, metadata: { action, reason: reasonStr, score: riskScore } });
							}

							if (riskScore > 8) {
								const ops = [];
								const banVal = JSON.stringify({ action: 'hard_ban', reason: reasonStr, score: riskScore, timestamp: new Date().toISOString() });
								if (payload.ja4) ops.push(env.AEGIS_STATE.put(`ja4:${payload.ja4}`, banVal, { expirationTtl: 86400, metadata: { action: 'hard_ban', reason: reasonStr, score: riskScore, timestamp: new Date().toISOString() } }));
								if (payload.sessionId) ops.push(env.AEGIS_STATE.put(`sid:${payload.sessionId}`, banVal, { expirationTtl: 86400, metadata: { action: 'hard_ban', reason: reasonStr, score: riskScore, timestamp: new Date().toISOString() } }));
								
								if (ops.length > 0) {
									await Promise.all(ops);
									console.log(`[ENFORCEMENT] Hard ban applied for JA4: ${payload.ja4 || 'N/A'}, Session: ${payload.sessionId || 'N/A'} (TTL: 24h)`);
								}
							} else if (riskScore >= 5 && riskScore <= 7) {
								if (payload.ja4) {
									const fricVal = JSON.stringify({ action: 'friction', reason: reasonStr, score: riskScore, timestamp: new Date().toISOString() });
									await env.AEGIS_STATE.put(`ja4:${payload.ja4}`, fricVal, { expirationTtl: 3600, metadata: { action: 'friction', reason: reasonStr, score: riskScore, timestamp: new Date().toISOString() } });
									console.log(`[ENFORCEMENT] Friction flag applied for JA4: ${payload.ja4} (TTL: 1h)`);
								}
							}
						} catch (e) {
							console.error("Aegis-Gate: Failed to parse AI verdict JSON", e);
						}
					} catch (error) {
						console.error("Aegis-Gate AI Analysis Error:", error);
					}
				};

				ctx.waitUntil(analyzeWithGemini(telemetryPayload, env.GOOGLE_AI_API_KEY));
			} catch (error) {
				// Fail silently on logging errors to guarantee the passthrough succeeds.
				console.error("Aegis-Gate Telemetry Error:", error);
			}
		}


		// 5. Mock Passthrough (Prevents Recursive Loops during testing)
		return new Response('Aegis-Gate: Request Passed and Logged.', { status: 200 });
	},
};
