# Swami Polytechnic Website (Static Mirror)

This is a static mirror of `https://www.swamipolytechnic.org/` captured via `wget --mirror`.

- Site root: `www.swamipolytechnic.org/`
- Entry file: `www.swamipolytechnic.org/index.html`
- Assets: `www.swamipolytechnic.org/css/`, `www.swamipolytechnic.org/gallery/` and other linked files mirrored locally

## Quick start (serve locally)

- Python 3 (built-in HTTP server):

  ```bash
  cd www.swamipolytechnic.org
  python3 -m http.server 8080
  # Open http://localhost:8080
  ```

- Node.js (http-server):

  ```bash
  npm install -g http-server
  cd www.swamipolytechnic.org
  http-server -p 8080 --cors
  # Open http://localhost:8080
  ```

- Docker (Nginx):

  ```bash
  docker run --rm -p 8080:80 \
    -v "$(pwd)/www.swamipolytechnic.org:/usr/share/nginx/html:ro" nginx:alpine
  # Open http://localhost:8080
  ```

## Notes

- This is a static snapshot. Any server-side functionality (e.g., PHP forms or dynamic endpoints) will not work offline.
- Internal links have been converted to point to local `.html` files by the mirroring tool.