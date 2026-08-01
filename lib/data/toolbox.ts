// Toolbox — the tools I actually use day to day, grouped by purpose.
// `icon` maps to a glyph in components/sections/Toolbox.tsx.
// `color` is the brand accent used to tint each tool's icon chip.

export type Tool = {
  name: string;
  role: string;
  icon: string;
  color: string;
};

export type ToolGroup = {
  category: string;
  tools: Tool[];
};

export const toolGroups: ToolGroup[] = [
  {
    category: "Cloud & Infrastructure",
    tools: [
      { name: "AWS Console", role: "Cloud provider", icon: "aws", color: "#f59e0b" },
      { name: "Terraform", role: "Infrastructure as code", icon: "terraform", color: "#7c3aed" },
      { name: "Docker", role: "Containerized services", icon: "docker", color: "#2f9be0" },
      { name: "Linux", role: "Servers & shell", icon: "linux", color: "#facc15" },
    ],
  },
  {
    category: "Delivery",
    tools: [
      { name: "GitHub Actions", role: "CI/CD pipelines", icon: "actions", color: "#22d3ee" },
      { name: "Nginx", role: "Reverse proxy & TLS", icon: "nginx", color: "#34d399" },
      { name: "Vercel", role: "Deploys & previews", icon: "vercel", color: "#e5e7eb" },
      { name: "Postman", role: "API testing", icon: "postman", color: "#ff6c37" },
    ],
  },
  {
    category: "Code & Build",
    tools: [
      { name: "VS Code", role: "Primary editor", icon: "vscode", color: "#3b82f6" },
      { name: "Cursor", role: "AI pair programming", icon: "cursor", color: "#c4b5fd" },
      { name: "Terminal", role: "Shell & scripting", icon: "terminal", color: "#22d3ee" },
      { name: "Git", role: "Version control", icon: "git", color: "#f0722f" },
    ],
  },
  {
    category: "Design",
    tools: [
      { name: "Figma", role: "UI design & prototyping", icon: "figma", color: "#f4693b" },
      { name: "Canva", role: "Quick brand graphics", icon: "canva", color: "#2dd4bf" },
    ],
  },
  {
    category: "AI Assist",
    tools: [
      { name: "Claude", role: "Coding & reasoning", icon: "claude", color: "#d97757" },
      { name: "ChatGPT", role: "Brainstorm & docs", icon: "chatgpt", color: "#10a37f" },
    ],
  },
  {
    category: "Productivity",
    tools: [
      { name: "Notion", role: "Docs & planning", icon: "notion", color: "#e5e7eb" },
      { name: "GitHub", role: "Code host & CI/CD", icon: "github", color: "#e5e7eb" },
    ],
  },
];
