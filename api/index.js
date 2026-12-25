import express from "express";
import { createServer } from "node:http";
import { httpServerHandler } from "cloudflare:node";
import { env } from "cloudflare:workers";

const app = express();
app.use(express.json());

const applicants = [
  { id: 1, fullname: "Ahmad Alfaris", email: "ahmad@example.com" },
  { id: 2, fullname: "Sara Yusuf", email: "sara@example.com" },
  { id: 3, fullname: "มุฮัมมัด อาลี", email: "muhammad@example.com" },
];

let nextId = 4;

app.get("/api/items", (req, res) => {
  res.json(applicants);
});

app.post("/api/items", (req, res) => {
  const fullname = (req.body?.fullname || "").trim();
  const email = (req.body?.email || "").trim();

  if (fullname === "" || email === "") {
    return res.status(400).json({ error: "กรุณากรอกชื่อ-นามสกุลและอีเมล" });
  }

  const applicant = { id: nextId++, fullname, email };
  applicants.push(applicant);
  res.status(201).json(applicant);
});

createServer(app).listen(8080);
export default httpServerHandler({ port: 8080 });
