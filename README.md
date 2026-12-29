# Nyx Jupyter

Jupyter addon for [Nyx Lab](https://nyxlib.org/lab/). It embeds the actual
remote Jupyter interface in an iframe. JupyterLab, Notebook and all installed
extensions are served by Jupyter itself, not bundled with the addon.

## Build

Use Node.js 20.19+, 22.13+ or 24+.

```bash
npm ci
npm run build
```

Run `npm run lint` to check the sources separately. The build runs ESLint automatically.

Deploy the generated `dist/` directory as an addon.
The addon entry point is `dist/index.js`.

## Configuration

Open Settings > Jupyter, add a server and set:

- **Name**: Display name in the toolbar.
- **Endpoint**: Complete URL of the Jupyter interface (e.g.
  `https://jupyter.example.org/lab` or `https://example.org/jupyter/tree`).
  Use the URL that you would normally open in a browser, without the token.
- **Token**: Optional Jupyter Server authentication token. If provided, it is
  passed as the Jupyter login URL parameter. Otherwise, use the normal Jupyter
  login page or an existing authenticated session.

Open the Jupyter panel. The first configured server is selected by default.
Choose another server in the toolbar combobox or use the reload button.
Only the selected server is framed. Switching servers or leaving the panel
unloads the current Jupyter interface; save open documents first.

The addon uses its own configuration, independent of Nyx JupyterLab.
Tokens are stored in the Nyx Lab configuration, not an encrypted vault.
Use trusted Jupyter endpoints, HTTPS, and do not export or share tokens.
Jupyter can use the token to execute code on its host.

## Server

Jupyter Server must explicitly allow Nyx Lab to embed its pages. For a web
deployment, merge the following example into `jupyter_server_config.json`:

```json
{
    "ServerApp": {
        "tornado_settings": {
            "headers": {
                "Content-Security-Policy": "frame-ancestors 'self' https://nyxlib.org"
            }
        }
    }
}
```

Add the actual Nyx Lab application origin when using Electron or Tauri.
For example, Tauri may use `tauri://localhost` or
`http://tauri.localhost` / `https://tauri.localhost`, depending on the
platform and configuration. Only allow the origins you use.
An opaque origin (such as some file-based Electron deployments) may require
a different application origin or a same-site deployment.

Check any reverse proxy's CSP and X-Frame-Options headers as well; a second
restrictive policy can still block the frame. The parent application must
permit the Jupyter URL in its own frame-src policy, if one is configured.

Keep Jupyter authentication and XSRF checks enabled. Cross-site iframes may
be affected by cookie restrictions even with a valid token. A same-site
HTTPS reverse proxy is recommended when third-party cookies are blocked.
Forward WebSocket upgrades and keep the Jupyter base URL consistent.
An HTTPS Nyx Lab page cannot normally frame an insecure HTTP remote service.

The addon does not send cross-origin API requests or try to read the iframe
document. A browser does not reliably expose iframe authentication,
HTTP errors or CSP failures to its parent. If the iframe is blank or
Jupyter rejects a request, check the browser console, Jupyter configuration
and proxy settings.

See [Jupyter Server embedding documentation](https://jupyter-server.readthedocs.io/en/stable/operators/public-server.html#embedding-the-notebook-in-another-website)
and [Jupyter Server authentication documentation](https://jupyter-server.readthedocs.io/en/latest/operators/security.html).

## License

GPL-3.0-only. Third-party dependencies retain their respective licenses.
