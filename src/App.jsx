import { useCallback, useEffect, useSyncExternalStore } from 'react'
import './styles/app.css'

import NavBar from './components/NavBar.jsx'
import Footer from './components/Footer.jsx'
import Home from './components/Home.jsx'
import Skills from './components/Skills.jsx'
import Projects from './components/Projects.jsx'
import Game from './components/Game.jsx'

const VIEWS = {
  home: Home,
  skills: Skills,
  projects: Projects,
  game: Game,
};

// Hash-based routes work on any static host without server rewrites.
const PATHS = {
  home: '#/',
  skills: '#/skills',
  projects: '#/projects',
  game: '#/projects/space-shooter',
};

function tabFromHash(hash) {
  const match = Object.keys(PATHS).find((tab) => PATHS[tab] === hash);
  return match ?? 'home';
}

function subscribeToHash(callback) {
  window.addEventListener('hashchange', callback);
  return () => window.removeEventListener('hashchange', callback);
}

function App() {
  const hash = useSyncExternalStore(subscribeToHash, () => window.location.hash);
  const activeTab = tabFromHash(hash);
  const ActiveComponent = VIEWS[activeTab];

  const setActiveTab = useCallback((tab) => {
    if (PATHS[tab]) window.location.hash = PATHS[tab];
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activeTab]);

  return (
    <div className="app-shell">
      <NavBar activeTab={activeTab} setActiveTab={setActiveTab} />
      <ActiveComponent setActiveTab={setActiveTab} />
      <Footer />
    </div>
  )
}

export default App
