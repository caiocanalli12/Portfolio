import { FaJava, FaBrain, FaChartBar, FaPython } from 'react-icons/fa';
import { SiN8N, SiMysql, SiOpencv, SiFlutter, SiDart, SiSqlite, SiC } from 'react-icons/si';

const projects = [
  {
    title: "Supply Chain Platform",
    description: "An integrated platform designed to monitor logistical bottlenecks, featuring automated supplier notifications powered by LLMs for vendors with high defect rates, alongside interactive data dashboards.",
    technologies: [
      { name: "MySQL", icon: SiMysql },
      { name: "n8n", icon: SiN8N },
      { name: "Groq LLM", icon: FaBrain },
      { name: "Power BI", icon: FaChartBar }
    ],
    link: "https://supply-chain-projeto.vercel.app/"
  },
  {
    title: "LibrasRec",
    description: "A real-time Brazilian Sign Language (Libras) to alphabet converter and detector that leverages computer vision to process inputs directly through the computer's webcam.",
    technologies: [
      { name: "Python", icon: FaPython },
      { name: "OpenCV", icon: SiOpencv }
    ],
    link: "https://github.com/Rodiza/LibrasRec"
  },
  {
    title: "High-Performance Trie Search",
    description: "A Java Swing application implementing an R-way Trie data structure for ultra-fast text indexing. It accurately maps and returns the exact line and column positions of words or emojis within documents.",
    technologies: [
      { name: "Java", icon: FaJava }
    ],
    link: "https://github.com/caiocanalli12/BuscaEmTrie"
  },
  {
    title: "Sorts Simulator",
    description: "An interactive algorithm simulator designed to visualize and analyze the mechanics and performance of various sorting methods.",
    technologies: [
      { name: "Java", icon: FaJava }
    ],
    link: "https://github.com/caiocanalli12/SortsSimulator"
  },
  {
    title: "GourmetLab",
    description: "A smart mobile application acting as a gastronomic laboratory to manage pantries and fetch custom recipes. Features offline access via SQLite and an optimized batch translation engine for external API data.",
    technologies: [
      { name: "Dart", icon: SiDart },
      { name: "Flutter", icon: SiFlutter },
      { name: "SQLite", icon: SiSqlite },
      { name: "C", icon: SiC }
    ],
    link: "https://github.com/caiocanalli12/GourmetLab"
  }
];

export default function Projects() {
  return (
    <section id="projects" className="w-full py-20 lg:py-24 px-6 md:px-12 flex justify-center">
      <div className="max-w-5xl w-full">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-main mb-8">
          Projects
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <a 
              key={index} 
              href={project.link} 
              target="_blank" 
              rel="noopener noreferrer"
              className="group flex flex-col p-6 rounded-lg bg-elevation border border-subtle transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <h3 className="font-heading font-semibold text-xl text-main group-hover:text-accent transition-colors truncate">
                {project.title}
              </h3>
              
              <p className="font-body text-base text-main leading-relaxed mt-2 mb-6 flex-grow">
                {project.description}
              </p>
              
              <div className="flex flex-wrap gap-4 items-center mt-auto">
                {project.technologies.map((tech, techIndex) => {
                  const Icon = tech.icon;
                  return (
                    <div key={techIndex} className="flex items-center gap-1.5">
                      <Icon className="w-4 h-4 text-main" />
                      <span className="font-heading text-xs md:text-sm text-main font-medium">
                        {tech.name}
                      </span>
                    </div>
                  );
                })}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
