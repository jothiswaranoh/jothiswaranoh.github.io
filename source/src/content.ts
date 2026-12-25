// All the words on the site live in this file. Edit here; the layout follows.

export const person = {
  name: 'Jothiswaran R',
  role: 'AI Engineer and Full Stack Developer',
  place: 'Coimbatore, India',
  email: 'jothiswaranoh5717@gmail.com',
  resume: './Jothiswaran_R_Resume_2026.pdf',
  links: [
    { label: 'LinkedIn', text: 'linkedin.com/in/jothiswaranoh', href: 'https://www.linkedin.com/in/jothiswaranoh/' },
    { label: 'GitHub', text: 'github.com/jothiswaranoh', href: 'https://github.com/jothiswaranoh' },
  ],
};

export const nav = [
  { label: 'About', id: 'about' },
  { label: 'Work', id: 'work' },
  { label: 'Experience', id: 'experience' },
  { label: 'Security', id: 'security' },
];

export const hero = {
  headline: 'AI systems, built for real work.',
  subline: `${person.name}, ${person.role}.`,
  primary: 'See my work',
  secondary: 'Download resume',
  portrait: { src: './images/portrait.jpg', alt: 'Black and white portrait of Jothiswaran R in a dark blazer' },
};

// Photos from Jothiswaran's LinkedIn posts. The first four also flash by when the page opens.
export const photos = [
  { src: './images/speaking.jpg', w: 965, h: 1261, alt: 'Jothiswaran speaking into a microphone by a window', caption: 'Speaking to students' },
  { src: './images/award.jpg', w: 2000, h: 1265, alt: 'Jothiswaran receiving an award on stage', caption: 'Client Excellence Award' },
  { src: './images/classroom.jpg', w: 1024, h: 537, alt: 'Jothiswaran talking to a full classroom', caption: 'AI talk at Rathinam' },
  { src: './images/team.jpg', w: 642, h: 505, alt: 'A group selfie with the hackathon team', caption: 'Mumbai Hacks' },
  { src: './images/podium.jpg', w: 524, h: 547, alt: 'Jothiswaran speaking at a podium', caption: 'Chief guest, Suguna College' },
];

export const about = {
  title: 'About',
  statement: '3+ years building production software for enterprise AI, banking, healthcare and bioinformatics.',
  body: 'I like the part where a loose business request becomes software people rely on. I work on the model, the API, the screen and the server it all runs on.',
  portrait: { src: './images/speaking.jpg', alt: 'Jothiswaran speaking into a microphone by a window' },
  stats: [
    { value: '3+ years', text: 'building production software' },
    { value: '1 week to ~10 min', text: 'for a banking report process' },
    { value: '8+ containers', text: 'managed with Docker and Nginx on Linux' },
  ],
};

export const services = {
  title: 'What I do',
  items: [
    { name: 'AI Agents and RAG', text: 'Agents that query databases, search documents and produce finished files, with guardrails around each request.', tools: 'LangGraph, LangChain, MCP, Qdrant' },
    { name: 'Full Stack and Mobile', text: 'Web and mobile products from the database to the screen, for business teams, patients and scientists.', tools: 'React, React Native, FastAPI, Rails' },
    { name: 'DevOps', text: 'Container setups, CI/CD pipelines and cloud servers that keep the product running after launch.', tools: 'Docker, Nginx, Linux, AWS' },
    { name: 'Security', text: 'Penetration testing and responsible disclosure, plus sign-in, access rules and audit logs in what I build.', tools: 'VAPT, OAuth, RBAC' },
  ],
};

// Each project has a 3D scene and a small demo that drives it. `demo` picks both; `scene` describes the 3D for screen readers.
export type Project = {
  name: string; role: string; period: string; text: string; tags: string[];
  demo: 'guard' | 'sql' | 'docs' | 'reps' | 'pipeline' | 'report'; scene: string;
};

export const work = {
  title: 'Selected work',
  note: 'Use the buttons to move each model, or drag it round. These are sketches with sample data, not the products.',
  projects: [
    { name: 'Enterprise AI Platform and Governance', role: 'AI and Full Stack Engineer', period: '2026 to present', demo: 'guard', scene: 'A 3D gate checks a request before it can reach one of three AI models.',
      text: 'An in-house chat platform for several AI models. An MCP gateway controls who can use which tool, and guardrails check every request before it is answered and logged.', tags: ['Multi-LLM chat', 'MCP gateway', 'Guardrails', 'FastAPI', 'React'] },
    { name: 'AI Agent and Automation Platform', role: 'AI Engineer and Full Stack Developer', period: '2026', demo: 'sql', scene: 'A 3D database beside a table. The rows that answer the question rise.',
      text: 'Agents that turn a plain question into SQL, run it and explain the result, along with agents for knowledge bases and order tracking.', tags: ['Text-to-SQL', 'LangGraph', 'RAG', 'PostgreSQL'] },
    { name: 'AI Document Intelligence Platform', role: 'AI Engineer and Full Stack Developer', period: '2025', demo: 'docs', scene: '3D pages standing in a tray. The page with the answer lifts out under a magnifying lens.',
      text: 'Upload long documents, search them by meaning and ask questions about what they say.', tags: ['Semantic search', 'Q&A', 'Qdrant', 'LangChain'] },
    { name: 'Healthcare and AI Rehabilitation Platform', role: 'Full Stack and Mobile Developer', period: '2025', demo: 'reps', scene: 'A 3D figure lifts a dumbbell in front of a phone camera.',
      text: 'Mobile apps for patients and therapists, with booking and records. Computer vision follows rehabilitation exercises and counts each repetition.', tags: ['React Native', 'Ruby on Rails', 'OpenCV', 'MongoDB'] },
    { name: 'Bioinformatics Pipeline Platform', role: 'Project lead', period: '2025', demo: 'pipeline', scene: 'A 3D sample tube moves along a conveyor through four stations.',
      text: 'A web app that lets scientists choose their data, start an analysis run and follow it from the browser.', tags: ['Ruby on Rails', 'React', 'Linux', 'GCP', 'Azure'] },
    { name: 'Banking Calculation Engine', role: 'Full Stack Developer', period: '2024 to 2025', demo: 'report', scene: 'A tall 3D pile of paper beside a clock. It shrinks to a thin report.',
      text: 'Complex financial calculations and automated reports for auditors, replacing a largely manual process.', tags: ['React', 'Ruby on Rails', 'PostgreSQL'] },
  ] as Project[],
};

// Sample data for the project demos.
export const demos = {
  guard: [
    { ask: 'Summarise this meeting note', ok: true, result: 'Allowed. Sent to the model and logged.' },
    { ask: 'My card number is 0000 0000', ok: false, result: 'Stopped. Personal data found.' },
    { ask: 'Delete the orders table', ok: false, result: 'Stopped. This user has no access to that tool.' },
  ],
  sql: [
    { ask: 'How many orders are late?', sql: "SELECT count(*) FROM orders\nWHERE status = 'late';", result: '12 orders are late.' },
    { ask: 'Who ordered most often?', sql: 'SELECT customer, count(*) AS n\nFROM orders GROUP BY customer\nORDER BY n DESC LIMIT 1;', result: 'Customer A, with 31 orders.' },
  ],
  docs: [
    { ask: 'Can I send it back?', line: 'Page 2: Returns are accepted for 30 days after delivery.' },
    { ask: 'When do I get the bill?', line: 'Page 4: Invoices are sent on the first of the month.' },
    { ask: 'Who can I call?', line: 'Page 3: Support answers on weekdays from nine to six.' },
  ],
  pipeline: ['Choose data', 'Check files', 'Run the analysis', 'Show results'],
  report: [{ ask: 'Before', result: '1 week' }, { ask: 'After', result: '~10 minutes' }],
};

export const experience = {
  title: 'Experience',
  company: 'Hash Agile Technologies',
  place: 'Coimbatore',
  roles: [
    { title: 'Software Engineer', period: 'May 2025 – Present', text: 'AI platforms, agents and MCP gateways, a healthcare app and a bioinformatics pipeline platform.' },
    { title: 'Associate Software Engineer', period: 'Jun 2024 – May 2025', text: 'A calculation and reporting engine for banking, in React, Rails and PostgreSQL.' },
    { title: 'Intern', period: 'Jul 2023 – Jun 2024', text: 'License workflows in a Rails application, working in an Agile team.' },
  ],
};

export const security = {
  title: 'Security research',
  photo: './images/eyes.jpg',
  statement: 'I started in ethical hacking. I still report what I find.',
  items: [
    { name: 'JioMart vulnerability report', when: 'Rewarded', text: 'Reported a vulnerability on the official website. Jio fixed it and rewarded the report.' },
  ],
};

export const skills = {
  title: 'Skills',
  groups: [
    { name: 'AI', tags: ['AI agents', 'RAG', 'LangChain', 'LangGraph', 'LiteLLM', 'MCP', 'FastMCP', 'Claude', 'OpenAI SDK', 'Qdrant', 'Text-to-SQL', 'Guardrails'] },
    { name: 'Backend', tags: ['Python', 'FastAPI', 'Ruby on Rails', 'Java', 'REST APIs', 'PostgreSQL', 'MongoDB'] },
    { name: 'Frontend and mobile', tags: ['React', 'React Native', 'JavaScript', 'HTML', 'CSS', 'Flutter', 'Firebase'] },
    { name: 'Cloud and DevOps', tags: ['Docker', 'Nginx', 'Linux', 'AWS', 'GCP', 'Azure', 'CI/CD', 'Bash'] },
    { name: 'Security', tags: ['VAPT', 'Penetration testing', 'API and OAuth testing', 'RBAC', 'Audit logging'] },
  ],
};

export const awards = {
  title: 'Awards and speaking',
  items: [
    { name: 'Client Excellence Award', by: 'Hash Agile Technologies', when: '2025' },
    { name: 'Pinnacle of Innovation Award', by: 'Hash Agile Technologies', when: '2024' },
    { name: 'AI expert talk', by: 'AI-Based Innovation Unleashed, Rathinam', when: '2026' },
    { name: 'Hackathon jury member', by: 'A 24-hour event with 15+ projects', when: '' },
  ],
  photo: { src: './images/award.jpg', alt: 'Jothiswaran receiving an award on stage, with their name on the screen behind' },
};

export const contact = {
  title: 'Contact',
  photo: './images/audience.jpg',
  headline: 'Have a system to build? Write to me.',
};

// What the 3D computer types. `code` goes in the editor, `terminal` below it ($ lines are typed).
export const screen = {
  file: 'agent_api.py',
  code: `from fastapi import FastAPI
from agent import Agent, tools

app = FastAPI()
agent = Agent(tools=[tools.sql, tools.docs])

@app.post("/ask")
async def ask(question: str):
    answer = await agent.run(question)
    return {"answer": answer}`,
  terminal: ['$ uvicorn agent_api:app', 'Application startup complete.', '$ curl -X POST "localhost:8000/ask?question=hello"', '{"answer": "Hello. What should we look up?"}'],
};
