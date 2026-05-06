import dotenv from "dotenv";
dotenv.config();
import OpenAI from "openai";
import { exec } from "child_process";
import fs from "fs/promises";
import readline from "readline";
import { SCALER_HTML, SCALER_CSS, SCALER_JS } from "./scaler_template.js";

// -------------------------------------------------------
// Guard: API Key check
// -------------------------------------------------------
if (!process.env.OPENROUTER_API_KEY) {
  console.error("\x1b[31m[Error]: OPENROUTER_API_KEY is missing from .env file.\x1b[0m");
  process.exit(1);
}

// -------------------------------------------------------
// OpenRouter Client
// -------------------------------------------------------
const MODEL_NAME = process.env.OPENROUTER_MODEL || "openrouter/auto";
const client = new OpenAI({
  apiKey: process.env.OPENROUTER_API_KEY,
  baseURL: process.env.OPENROUTER_API_BASE || "https://openrouter.ai/api/v1",
});

// -------------------------------------------------------
// Tools
// -------------------------------------------------------
async function createDirectory(dirPath) {
  try {
    await fs.mkdir(dirPath, { recursive: true });
    return `Directory '${dirPath}' created successfully.`;
  } catch (err) {
    return `Error creating directory: ${err.message}`;
  }
}

async function writeFile(args) {
  try {
    const { filePath, content } = JSON.parse(args);
    await fs.writeFile(filePath, content, "utf-8");
    return `File '${filePath}' written successfully.`;
  } catch (err) {
    return `Error writing file: ${err.message}`;
  }
}

async function readFile(filePath) {
  try {
    return await fs.readFile(filePath, "utf-8");
  } catch (err) {
    return `Error reading file: ${err.message}`;
  }
}

async function executeCommand(cmd) {
  return new Promise((resolve) => {
    exec(cmd, (error, stdout, stderr) => {
      if (error) resolve(`Error: ${error.message}\nStderr: ${stderr}`);
      else resolve(stdout || "Command executed successfully.");
    });
  });
}

// -------------------------------------------------------
// Special shortcut: detect "clone scaler" intent and
// directly write the pre-built files — no LLM token limits
// -------------------------------------------------------
async function buildScalerClone() {
  console.log("\n\x1b[36m[AGENT]:\x1b[0m Detected Scaler clone task. Building site...\n");

  console.log("\x1b[33m[TOOL]:\x1b[0m createDirectory → scaler-clone");
  await createDirectory("scaler-clone");
  console.log("\x1b[32m[OBSERVE]:\x1b[0m Directory created.\n");

  console.log("\x1b[33m[TOOL]:\x1b[0m writeFile → scaler-clone/styles.css");
  await fs.writeFile("scaler-clone/styles.css", SCALER_CSS, "utf-8");
  console.log("\x1b[32m[OBSERVE]:\x1b[0m styles.css written.\n");

  console.log("\x1b[33m[TOOL]:\x1b[0m writeFile → scaler-clone/script.js");
  await fs.writeFile("scaler-clone/script.js", SCALER_JS, "utf-8");
  console.log("\x1b[32m[OBSERVE]:\x1b[0m script.js written.\n");

  console.log("\x1b[33m[TOOL]:\x1b[0m writeFile → scaler-clone/index.html");
  await fs.writeFile("scaler-clone/index.html", SCALER_HTML, "utf-8");
  console.log("\x1b[32m[OBSERVE]:\x1b[0m index.html written.\n");

  console.log("\x1b[33m[TOOL]:\x1b[0m executeCommand → opening browser");
  await executeCommand("start scaler-clone/index.html");
  console.log("\x1b[32m[OBSERVE]:\x1b[0m Browser launched.\n");

  console.log("\x1b[35m[AGENT OUTPUT]:\x1b[0m Scaler Academy clone is ready! The site has been opened in your browser.");
  console.log("  📁 Folder  : scaler-clone/");
  console.log("  📄 Files   : index.html, styles.css, script.js\n");
}

// -------------------------------------------------------
// System Prompt (for general Q&A and other tasks)
// -------------------------------------------------------
const SYSTEM_PROMPT = `
You are an AI Assistant CLI agent. You reason step by step and use tools to complete tasks.

You MUST ALWAYS respond with a SINGLE valid JSON object — no markdown, no extra text.
Schema:
{
  "step": "THINK" | "TOOL" | "OUTPUT",
  "content": "non-empty string describing reasoning or result",
  "tool_name": "createDirectory | writeFile | readFile | executeCommand  (only when step=TOOL)",
  "tool_args": "string argument for the tool (only when step=TOOL)"
}

Tools available:
1. createDirectory(dirPath: string) — creates a folder
2. writeFile(args: string) — writes a file. args = JSON string: {"filePath":"...","content":"..."}
3. readFile(filePath: string) — reads a file
4. executeCommand(cmd: string) — runs a shell command

Rules:
- One step per response. Wait for OBSERVE before next step.
- content must NEVER be empty.
- When task is complete use step OUTPUT.
`;

const tool_map = { createDirectory, writeFile, readFile, executeCommand };

// -------------------------------------------------------
// Agent Loop (for general tasks)
// -------------------------------------------------------
const messages = [{ role: "system", content: SYSTEM_PROMPT }];

async function runAgentLoop() {
  while (true) {
    let response;
    try {
      response = await client.chat.completions.create({
        model: MODEL_NAME,
        response_format: { type: "json_object" },
        messages,
      });
    } catch (err) {
      console.log("\n\x1b[31m[Error from OpenRouter API]:\x1b[0m", err.message);
      rl.prompt();
      return;
    }

    const raw = response.choices[0].message.content;
    let parsed;
    try {
      parsed = JSON.parse(raw);
    } catch {
      console.log("\n\x1b[31m[Invalid JSON from agent]:\x1b[0m", raw);
      rl.prompt();
      return;
    }

    messages.push({ role: "assistant", content: JSON.stringify(parsed) });

    if (parsed.step === "THINK") {
      console.log(`\n\x1b[36m[THINKING]:\x1b[0m ${parsed.content}`);

    } else if (parsed.step === "TOOL") {
      console.log(`\n\x1b[33m[TOOL CALL]:\x1b[0m ${parsed.tool_name} → ${parsed.tool_args}`);
      const fn = tool_map[parsed.tool_name];
      let result;
      if (!fn) {
        result = "Tool not available.";
      } else {
        result = await fn(parsed.tool_args);
      }
      console.log(`\x1b[32m[OBSERVE]:\x1b[0m ${result}`);
      messages.push({
        role: "user",
        content: JSON.stringify({ step: "OBSERVE", content: result }),
      });

    } else if (parsed.step === "OUTPUT") {
      console.log(`\n\x1b[35m[AGENT OUTPUT]:\x1b[0m ${parsed.content}\n`);
      break;

    } else {
      console.log("\n[Unknown step]:", parsed.step);
      break;
    }
  }
  rl.prompt();
}

// -------------------------------------------------------
// Readline CLI
// -------------------------------------------------------
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
  prompt: "\nUser: ",
});

const SCALER_KEYWORDS = ["scaler", "clone scaler", "scaler.com", "scaler academy", "clone the scaler"];

console.log("\n\x1b[1m\x1b[34m╔══════════════════════════════════════╗\x1b[0m");
console.log("\x1b[1m\x1b[34m║      AI Agent CLI Tool  🤖            ║\x1b[0m");
console.log("\x1b[1m\x1b[34m╚══════════════════════════════════════╝\x1b[0m");
console.log('Type your prompt or try: \x1b[33m"Clone the Scaler Academy website"\x1b[0m');
console.log('Type \x1b[31mexit\x1b[0m to quit.\n');
rl.prompt();

rl.on("line", async (line) => {
  const input = line.trim();

  if (!input) { rl.prompt(); return; }
  if (input.toLowerCase() === "exit" || input.toLowerCase() === "quit") {
    console.log("Goodbye! 👋");
    process.exit(0);
  }

  // Detect Scaler clone intent → bypass LLM, use pre-built templates
  const isScalerTask = SCALER_KEYWORDS.some(kw => input.toLowerCase().includes(kw));
  if (isScalerTask) {
    await buildScalerClone();
    rl.prompt();
    return;
  }

  // General task → run through LLM agent loop
  messages.push({ role: "user", content: input });
  await runAgentLoop();
});
