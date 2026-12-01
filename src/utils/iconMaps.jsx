import { createElement } from "react"
import {
  SiCss,
  SiDocker,
  SiDotnet,
  SiElectron,
  SiExpress,
  SiFastapi,
  SiFigma,
  SiFlutter,
  SiGit,
  SiGithub,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiJest,
  SiJupyter,
  SiKeras,
  SiMariadb,
  SiMui,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiNumpy,
  SiOpencv,
  SiPandas,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiPytorch,
  SiR,
  SiReact,
  SiScikitlearn,
  SiScipy,
  SiSqlite,
  SiStreamlit,
  SiSupabase,
  SiTailwindcss,
  SiTensorflow,
  SiTypescript,
  SiVercel,
  SiVite,
  SiVitest,
  SiYoutube,
  SiZod,
} from "react-icons/si"
import { FiDownload, FiExternalLink } from "react-icons/fi"
import { FaCloud, FaDatabase, FaFlask, FaLink, FaLinkedin, FaMicrosoft, FaPencilRuler } from "react-icons/fa"

const techIconMap = {
  Python: SiPython,
  JavaScript: SiJavascript,
  TypeScript: SiTypescript,
  "C#": FaMicrosoft,
  PHP: SiPhp,
  R: SiR,
  SQL: FaDatabase,
  HTML: SiHtml5,
  CSS: SiCss,
  React: SiReact,
  "Next.js": SiNextdotjs,
  "React Native": SiReact,
  Electron: SiElectron,
  "Tailwind CSS": SiTailwindcss,
  "Node.js": SiNodedotjs,
  Express: SiExpress,
  FastAPI: SiFastapi,
  Flutter: SiFlutter,
  ".NET (WPF, ASP.NET)": SiDotnet,
  PyTorch: SiPytorch,
  TensorFlow: SiTensorflow,
  Keras: SiKeras,
  "Scikit-learn": SiScikitlearn,
  Zod: SiZod,
  Pandas: SiPandas,
  NumPy: SiNumpy,
  OpenCV: SiOpencv,
  SciPy: SiScipy,
  Docker: SiDocker,
  Git: SiGit,
  GitHub: SiGithub,
  "GitHub Actions (CI/CD)": SiGithubactions,
  "AWS (EC2, S3, ECR, App Runner, SES)": FaCloud,
  Railway: SiVite,
  Vercel: SiVercel,
  Playwright: FaFlask,
  Vitest: SiVitest,
  Jest: SiJest,
  "Jupyter Notebook": SiJupyter,
  Streamlit: SiStreamlit,
  PostgreSQL: SiPostgresql,
  "Supabase (RLS)": SiSupabase,
  "SQLite (FTS5)": SiSqlite,
  "SQL Server": FaDatabase,
  MariaDB: SiMariadb,
  MySQL: SiMysql,
  Figma: SiFigma,
  "UI/UX Design": FaPencilRuler,
  "Design Systems": SiMui,
  Prototyping: FaLink,
  "Responsive UI": FaPencilRuler,
}

const linkTypeIconMap = {
  github: SiGithub,
  website: FiExternalLink,
  streamlit: SiStreamlit,
  linkedin: FaLinkedin,
  youtube: SiYoutube,
  download: FiDownload,
}

export const linkTypeStyles = {
  github: "bg-black text-white hover:opacity-90",
  website: "bg-zinc-950 text-zinc-50 hover:opacity-90 dark:bg-zinc-50 dark:text-zinc-950 dark:hover:brightness-95",
  streamlit: "bg-red-600 text-white hover:bg-red-700",
  linkedin: "bg-blue-600 text-white hover:bg-blue-700",
  youtube: "bg-red-600 text-white hover:bg-red-700",
  download: "bg-zinc-800 text-zinc-50 hover:bg-zinc-700",
}

export function getTechIcon(label) {
  return techIconMap[label] ?? FaLink
}

export function getLinkTypeIcon(type) {
  return linkTypeIconMap[type] ?? FiExternalLink
}

export function renderTechIcon(label, className) {
  const Icon = getTechIcon(label)
  return createElement(Icon, { className, "aria-hidden": true })
}

export function renderLinkTypeIcon(type, className) {
  const Icon = getLinkTypeIcon(type)
  return createElement(Icon, { className, "aria-hidden": true })
}
