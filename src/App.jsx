import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-grow flex flex-col max-w-7xl mx-auto w-full">
        <Hero />
        <About />
        <Skills />
      </main>
    </div>
  )
}

export default App
