# cloudawg-hello

A tiny web app for trying [ClouDAWG](https://cloudawg.com): one file, no packages.

- It listens on `$PORT` (8080) on `0.0.0.0` and logs each request to standard output.
- It counts visits in `/data`, which ClouDAWG keeps across deploys.
- The `GREETING` setting changes the page's heading.
- `/health` answers `ok`.

Ask your AI assistant, with ClouDAWG connected:

> Put https://github.com/Subxan/cloudawg-hello online on ClouDAWG and call it my-first-app

Run it yourself with `node server.js`, then open http://localhost:8080.

## The `blocked` branch

The `blocked` branch is the same app with one deliberate problem: it pins lodash 4.17.11, which has a known critical vulnerability (CVE-2019-10744). Deploying it shows ClouDAWG's review at work: the deploy is blocked with the fix "Upgrade lodash to 4.17.12 or later". Don't use that branch for anything real.
