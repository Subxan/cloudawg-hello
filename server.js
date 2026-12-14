// A tiny web app for trying ClouDAWG.
// THIS BRANCH ("blocked") IS DELIBERATELY UNSAFE: it pins lodash 4.17.11, which has a known critical
// vulnerability (CVE-2019-10744), so ClouDAWG's review blocks the deploy. Use the main branch for a real app.
// It listens on $PORT, logs to standard output, and keeps a visit count in /data.
const http = require("http");
const fs = require("fs");
const path = require("path");
const _ = require("lodash");

const port = Number(process.env.PORT) || 8080;
const greeting = _.trim(process.env.GREETING || "Hello from ClouDAWG");
const dataDir = fs.existsSync("/data") ? "/data" : path.join(__dirname, ".data");
const countFile = path.join(dataDir, "visits.txt");

function nextVisit() {
  try {
    fs.mkdirSync(dataDir, { recursive: true });
    const before = fs.existsSync(countFile) ? Number(fs.readFileSync(countFile, "utf8")) || 0 : 0;
    const n = before + 1;
    fs.writeFileSync(countFile, String(n));
    return n;
  } catch {
    return null;
  }
}

function escape(text) {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
}

const server = http.createServer((req, res) => {
  if (req.url === "/health") {
    res.writeHead(200, { "content-type": "text/plain" });
    return res.end("ok\n");
  }
  const visits = nextVisit();
  console.log(`${new Date().toISOString()} ${req.method} ${req.url} visit=${visits}`);
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(`<!doctype html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${escape(greeting)}</title></head>
<body style="font-family: system-ui, sans-serif; max-width: 36rem; margin: 4rem auto; padding: 0 1rem; line-height: 1.5">
  <h1>${escape(greeting)}</h1>
  <p>This app is running on ClouDAWG.${visits ? ` It has been opened ${visits} time${visits === 1 ? "" : "s"}.` : ""}</p>
  <p>Change the GREETING setting and deploy again to change the heading.</p>
</body>
</html>
`);
});

server.listen(port, "0.0.0.0", () => console.log(`listening on 0.0.0.0:${port}`));
