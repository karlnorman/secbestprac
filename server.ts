// server.ts
import type { Request, Response } from "express";
import helmet from "helmet"; // ✅ secure HTTP headers

const express = require("express");
const next = require("next");
const fs = require("fs");
const https = require("https");
const path = require("path");

const port = 443;
const dev = process.env.NODE_ENV !== "production";
const app = next({ dev });
const handle = app.getRequestHandler();

const httpsOptions = {
  key: fs.readFileSync(path.join(__dirname, "cert/key.pem")),
  cert: fs.readFileSync(path.join(__dirname, "cert/cert.pem")),
};

app.prepare().then(() => {
  const server = express();

  // ✅ Use Helmet before routes
  server.use(
    helmet({
      contentSecurityPolicy: false,
    })
  );

  // ✅ Optional custom route
  server.get("/hello", (req: Request, res: Response) => {
    res.send("Hello from secure Next.js + Express!");
  });

  // ✅ Catch-all for Next.js routes
  server.use((req: Request, res: Response) => {
    return handle(req, res);
  });

  https.createServer(httpsOptions, server).listen(port, () => {
    console.log(`✅ HTTPS server running at https://localhost:${port}`);
  });
});
