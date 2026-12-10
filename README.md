# cloudawg-hello

A tiny web app for trying [ClouDAWG](https://cloudawg.com): one file, no packages.

- It listens on `$PORT` (8080) on `0.0.0.0` and logs each request to standard output.
- It counts visits in `/data`, which ClouDAWG keeps across deploys.
- The `GREETING` setting changes the page's heading.
- `/health` answers `ok`.

Ask your AI assistant, with ClouDAWG connected:

> Put https://github.com/Subxan/cloudawg-hello online on ClouDAWG and call it my-first-app

Run it yourself with `node server.js`, then open http://localhost:8080.
