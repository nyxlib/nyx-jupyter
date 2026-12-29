[![][License img]][License]

<div>
    <a href="http://lpsc.in2p3.fr/" target="_blank">
        <img src="https://raw.githubusercontent.com/nyxlib/nyx-node/main/docs/img/logo_lpsc.svg" height="72"></a>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    <a href="http://www.in2p3.fr/" target="_blank">
        <img src="https://raw.githubusercontent.com/nyxlib/nyx-node/main/docs/img/logo_in2p3.svg" height="72"></a>
    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
    <a href="http://www.univ-grenoble-alpes.fr/" target="_blank">
        <img src="https://raw.githubusercontent.com/nyxlib/nyx-node/main/docs/img/logo_uga.svg" height="72"></a>
</div>

# Nyx Jupyter

Jupyter addon for [Nyx Lab](https://nyxlib.org/lab/) using an iframe.

## Build

```bash
npm ci
npm run build
```
Deploy the generated `dist/` directory as an addon.

## Configuration

In Settings > Jupyter, add a server:

- **Name**: Server name.
- **Endpoint**: Jupyter interface URL without the token (e.g. `
  https://jupyter.example.org/lab`).
- **Token**: Optional authentication token (stored in the Nyx Lab configuration).

## Jupyter Server

To allow Nyx Lab (Web, Electron and Tauri 2) to embed Jupyter, merge the
following into `jupyter_server_config.json`:

```json
{
    "ServerApp": {
        "tornado_settings": {
            "headers": {
                "Content-Security-Policy": "frame-ancestors 'self' https://nyxlib.org file: tauri://localhost http://tauri.localhost https://tauri.localhost"
            }
        }
    }
}
```
For development, also allow `http://localhost:1234` if needed.

Restart Jupyter Server. Keep authentication and XSRF protection enabled, use
HTTPS, and avoid conflicting CSP or X-Frame-Options headers in the reverse
proxy. The proxy must support WebSocket upgrades.

Note: `file:` allows embedding from local files, including Electron's local
application. If third-party cookies are blocked, use a same-site HTTPS
deployment.

[License]:https://www.gnu.org/licenses/gpl-3.0.txt
[License img]:https://img.shields.io/badge/License-GPL_3.0_or_later-blue.svg
