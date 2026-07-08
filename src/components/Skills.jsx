import { FaJava, FaLaptopCode, FaBrain, FaSync, FaPuzzlePiece, FaGithub, FaChartBar, FaPython } from 'react-icons/fa';
import { SiC, SiN8N, SiMysql, SiSqlite, SiPostgresql, SiFlutter, SiDart } from 'react-icons/si';
import { TbApi } from 'react-icons/tb';

const skills = [
  { name: 'Python', icon: FaPython },
  { name: 'Java', icon: FaJava },
  { name: 'C', icon: SiC },
  { name: 'Flutter', icon: SiFlutter },
  { name: 'Dart', icon: SiDart },
  { name: 'MySQL', icon: SiMysql },
  { name: 'PostgreSQL', icon: SiPostgresql },
  { name: 'SQLite', icon: SiSqlite },
  { name: 'Web Developing', icon: FaLaptopCode },
  { name: 'n8n', icon: SiN8N },
  { name: 'API Integration', icon: TbApi },
  { name: 'Power BI', icon: FaChartBar },
  { name: 'NLP Concepts', icon: FaBrain },
  { name: 'Agile Methodologies', icon: FaSync },
  { name: 'Algorithmic Problem-Solving', icon: FaPuzzlePiece },
  { name: 'Git / GitHub', icon: FaGithub }
];

export default function Skills() {
  return (
    <section id="skills" className="w-full py-20 lg:py-24 px-6 md:px-12 flex justify-center">
      <div className="max-w-3xl w-full">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-main mb-8">
          Skills
        </h2>
        
        <div className="flex flex-wrap gap-3 md:gap-4">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <div 
                key={index}
                className="flex items-center gap-2 px-4 py-2 border border-subtle bg-elevation rounded-full transition-all duration-300 hover:-translate-y-1 hover:shadow-sm"
              >
                <Icon className="w-5 h-5 text-main" />
                <span className="font-heading text-sm md:text-base text-main font-medium">
                  {skill.name}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
