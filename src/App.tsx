import { useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ProjectProvider } from './context/ProjectContext';
import { LoadingScreen } from './components/LoadingScreen';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { ProjectArchive } from './pages/ProjectArchive';
import { ProjectDetail } from './pages/ProjectDetail';
import { PublishingDemo } from './pages/PublishingDemo';

export function App() {
  const [loadingComplete, setLoadingComplete] = useState(false);

  return (
    <ProjectProvider>
      <BrowserRouter>
        {!loadingComplete && (
          <LoadingScreen onComplete={() => setLoadingComplete(true)} />
        )}
        <div className="min-h-screen flex flex-col bg-[#F6F4EF] text-[#343A37]">
          <Navbar />
          <div className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/reviews" element={<ProjectArchive />} />
              <Route path="/projects/:slug" element={<ProjectDetail />} />
              <Route path="/publishing-demo" element={<PublishingDemo />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </ProjectProvider>
  );
}

export default App;
