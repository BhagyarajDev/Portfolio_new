import { useState } from 'react'
import './App.css'
import Header from './component/Header'
import Projects from './component/Project'
import Skills from './component/Skill'
import Navbar from './component/Navbar'
import Services from './component/Service'
import Footer from './component/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="bg-slate-900 text-white selection:bg-cyan-500 selection:text-white">
      <Navbar />
      <main>
        <Header />
        <Skills />

        <Projects />
        <Services />
      </main>
      <Footer />
    </div>
  )
}

export default App
