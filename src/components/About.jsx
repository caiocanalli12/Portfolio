export default function About() {
  return (
    <section id="about" className="w-full py-20 lg:py-24 px-6 md:px-12 flex justify-center">
      <div className="max-w-3xl w-full">
        <h2 className="font-heading font-bold text-2xl md:text-3xl text-main mb-8">
          About me
        </h2>
        
        <div className="text-main font-body text-lg leading-relaxed">
          <p className="mb-6">
            Computer Science student at IFSP with a strong focus on evolving into a <strong className="font-bold text-main">Full Stack Developer</strong>. Building upon a solid foundation in algorithmic problem-solving and robust technologies like Java and C, my primary goal is creating efficient, high-performance applications.
          </p>
          <p className="mb-6">
            With a background that spans a CNPq scientific research fellowship and formal training in Mechatronics, I bring a highly analytical, data-driven perspective to software architecture. Beyond core programming, I leverage tools like n8n for process automation, integrate complex APIs, and apply NLP concepts to build smarter applications.
          </p>
          <p className="mb-6">
            Backed by an international English certification (Michigan Language Assessment), I am fully equipped to collaborate within global, agile teams and eager to contribute to scalable, innovative software solutions as I transition into the industry.
          </p>
        </div>
      </div>
    </section>
  )
}
