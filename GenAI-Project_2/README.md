# AI Agent CLI Tool 🤖

A conversational CLI agent that uses **OpenRouter's LLM API** to reason through tasks, execute tools, and produce real output files — similar to how Cursor/Windsurf work.

## Features

- 💬 Interactive terminal chat loop
- 🧠 Agentic reasoning: `THINK → TOOL → OBSERVE → OUTPUT`
- 🛠️ Tools: `createDirectory`, `writeFile`, `readFile`, `executeCommand`
- 🌐 **Scaler Academy website clone** — generates a fully working HTML/CSS/JS site in one command

## Demo

Run the agent and type:
```
Clone the Scaler Academy website
```

The agent will:
1. Create a `scaler-clone/` directory
2. Write `index.html`, `styles.css`, `script.js`
3. Open the site in your browser automatically

## Setup

```bash
# 1. Clone the repo
git clone https://github.com/harshit621/GenAI-Project_2.git
cd GenAI-Project_2

# 2. Install dependencies
npm install

# 3. Set up your API key
cp .env.example .env
# Edit .env and add your OpenRouter API key from https://openrouter.ai/keys
# Optionally set OPENROUTER_MODEL (defaults to openrouter/auto)

# 4. Run the agent
node index.js
```

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **LLM**: OpenRouter API (configure with `OPENROUTER_MODEL`)
- **SDK**: `openai`
- **Other**: `dotenv`

## Project Structure

```
GenAI-Project_2/
├── index.js           # Main CLI agent
├── scaler_template.js # Pre-built Scaler Academy HTML/CSS/JS
├── .env.example       # API key template
├── package.json
└── README.md
```
