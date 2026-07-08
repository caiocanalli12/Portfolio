export default function Hero() {
  return (
    <section className="w-full min-h-[75vh] px-6 md:px-12 py-12 flex flex-col md:flex-row items-center justify-center gap-12 lg:gap-24">
      {/* Coluna da Esquerda (Texto) */}
      <div className="w-full md:w-[60%] flex flex-col justify-center text-center md:text-left">
        <h1 className="font-heading font-bold text-5xl md:text-6xl lg:text-8xl tracking-tight mb-6 lg:mb-8 text-main leading-none">
          Hello, <br className="hidden md:block" /> I am Caio Canalli.
        </h1>
        <p className="font-body text-lg md:text-xl lg:text-2xl leading-relaxed text-main max-w-2xl mx-auto md:mx-0 font-medium">
          Full Stack Developer.
        </p>
        
        <div className="mt-10">
          <a href="#contact" className="inline-block bg-accent text-[#e6eed6] px-8 py-4 rounded-full font-heading font-bold text-lg hover:opacity-90 transition-opacity shadow-sm">
            Contact Me
          </a>
        </div>
      </div>

      {/* Coluna da Direita (Foto) */}
      <div className="w-full md:w-[40%] flex justify-center md:justify-end items-center mt-12 md:mt-0">
        <div className="w-64 h-80 md:w-80 md:h-[28rem] border-2 border-subtle rounded-3xl overflow-hidden bg-elevation flex items-center justify-center transition-transform hover:scale-[1.02] duration-500">
          <span className="text-subtle font-body italic text-lg">Your Photo Here</span>
          {/* 
            Substitua a tag <span> acima por sua imagem real:
            <img src="/sua-foto.jpg" alt="Caio Canalli" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700" /> 
          */}
        </div>
      </div>
    </section>
  )
}
