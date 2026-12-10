import { useState } from 'react'
import './styles/app.css'

import NavBar from './components/NavBar.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'

const VIEWS = {
  home: Home,
  skills: Skills,
  projects: Projects,
};

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const ActiveComponent = VIEWS[activeTab];

  return (
    <div className="app-shell">
      <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />
      <ActiveComponent setActiveTab={setActiveTab} />
      <Footer />
    </div>
  )
}

export default App
