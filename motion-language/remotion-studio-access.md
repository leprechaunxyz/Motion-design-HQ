# Running and accessing Remotion Studio

## Purpose
Give the project owner a reliable way to open the actual Remotion Studio interface, preview compositions, scrub frames, and inspect changes. A successful render or a server responding inside the cloud machine does not prove that the owner can access it from a phone.

## What localhost means
- `http://localhost:3000` and `http://127.0.0.1:3000` refer to the machine on which the browser/request is running.
- If Remotion runs in a remote Vercel sandbox, opening localhost on the user's Android phone points to the phone, not the sandbox.
- The fact that `curl http://localhost:3000/EntropyStickman` returns HTTP 200 inside the sandbox proves only that the Studio server is responding inside that sandbox.
- The actual Studio route for this project is `/EntropyStickman`; the Studio server uses port `3000`.

## Start Studio in the project environment
From the project root:

```bash
cd /vercel/passion-project
npx remotion studio --host 0.0.0.0
```

Keep the process alive. Verify from the same environment:

```bash
curl -I http://localhost:3000/EntropyStickman
```

Expected result: HTTP 200. This is an internal health check only, not an external preview test.

## Access from a computer on the same LAN
If the project is running on the user's own computer (not a remote sandbox):
1. Start Studio with `--host 0.0.0.0`.
2. Find that computer's private LAN IP address.
3. From a phone/computer on the same trusted Wi-Fi, open `http://<LAN-IP>:3000/EntropyStickman`.
4. Allow the port through the computer's firewall only on the trusted private network.

Do not expose port 3000 directly to the public internet by router port-forwarding.

## Access from Android when the project runs in a remote cloud sandbox
A remote sandbox's localhost is not reachable directly from Android. The cloud environment must provide one of:
- A persistent authenticated development-environment port-forward (preferred when available), forwarding port 3000 to a browser URL.
- A properly configured, persistent tunnel with access controls and a stable hostname.
- A separately hosted development environment that explicitly supports long-running processes, WebSockets, and port forwarding.

The resulting public URL must be tested from outside the sandbox, ideally on the user's phone, and must load the Remotion Studio HTML and its WebSocket/HMR connections. A server-side curl to the tunnel URL is not sufficient proof of phone usability.

## Failed approaches / known limitations in this project
- A temporary Cloudflare quick tunnel attempt failed during provisioning with HTTP 429.
- An SSH-based Pinggy tunnel could not connect because outbound port 22 was unreachable.
- Localtunnel presented a 511 browser challenge, so it was not accepted as a usable preview.
- Tunnelmole mapped to port 3000 and returned Studio HTML from a sandbox-side curl, but the user experienced very slow loading / a broken link. Do not reuse or present that temporary URL as working.
- The Vercel sandbox desktop dashboard is not the Remotion Studio editor URL. Do not present it as the preview.
- Remotion Studio is a self-hosted developer interface, not a hosted account editor that the user can simply sign into at remotion.dev.

## Acceptance checklist before sending a preview link
- [ ] Studio process is running persistently in the intended project directory.
- [ ] The exact composition route (currently `/EntropyStickman`) returns successfully.
- [ ] The external URL is stable and opens from outside the sandbox.
- [ ] Remotion Studio UI loads fully, not just an HTML shell.
- [ ] Timeline scrubbing and composition playback work.
- [ ] WebSocket/HMR connection works; verify an edit/reload if feasible.
- [ ] Test on Android/mobile network or ask the user to test before calling it ready.
- [ ] Label temporary links as temporary; never describe an untested URL as verified.

## Practical next decision
For phone-only editing, use a cloud development environment with a persistent port-3000 forward or configure a named, authenticated tunnel on a domain the user controls. If neither is available, the honest fallback is to run Studio on the user's own computer and access it over trusted Wi-Fi.