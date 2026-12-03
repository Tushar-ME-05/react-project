import { FaAws, FaBrain, FaCloud, FaCode, FaJava, FaMicrochip, FaPlug, FaShieldHalved } from 'react-icons/fa6';
import { SiBootstrap, SiC, SiCplusplus, SiCss, SiExpress, SiGit, SiGithub, SiHtml5, SiIntellijidea, SiJavascript, SiJsonwebtokens, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPostgresql, SiPostman, SiPython, SiReact, SiSpringboot, SiTailwindcss, SiVite } from 'react-icons/si';
import { VscVscode } from 'react-icons/vsc';

export const techIcons = {
  HTML5: [SiHtml5, '#ff7143'], CSS3: [SiCss, '#4d9fff'], JavaScript: [SiJavascript, '#f7df1e'], 'React.js': [SiReact, '#61dafb'],
  'Next.js': [SiNextdotjs, '#ffffff'], Bootstrap: [SiBootstrap, '#a47cff'], 'Tailwind CSS': [SiTailwindcss, '#38d6e8'],
  Java: [FaJava, '#ff9d3d'], 'Node.js': [SiNodedotjs, '#7bd66b'], 'Express.js': [SiExpress, '#e8e8f0'], 'Spring Boot': [SiSpringboot, '#7ed957'],
  'REST APIs': [FaPlug, '#5be7ff'], MongoDB: [SiMongodb, '#4fd36b'], MySQL: [SiMysql, '#5fb2e6'], PostgreSQL: [SiPostgresql, '#7ea8f0'],
  C: [SiC, '#a8b9ff'], 'C++': [SiCplusplus, '#6fa8ff'], Python: [SiPython, '#ffd25a'], AWS: [FaAws, '#ffa733'], Git: [SiGit, '#ff6a4d'],
  GitHub: [SiGithub, '#ffffff'], Postman: [SiPostman, '#ff7a45'], 'VS Code': [VscVscode, '#3ea6ff'], 'IntelliJ IDEA': [SiIntellijidea, '#ff5c93'],
  Cybersecurity: [FaShieldHalved, '#5be7ff'], 'AI and Machine Learning': [FaBrain, '#d08cff'], 'Software Engineering': [FaCode, '#7dffa8'],
  'Cloud Computing': [FaCloud, '#9fd4ff'], JWT: [SiJsonwebtokens, '#ff6bd6'], Vite: [SiVite, '#b78cff'],
};
export const fallbackIcon = [FaMicrochip, '#a996ff'];
