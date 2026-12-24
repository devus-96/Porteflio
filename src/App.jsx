import { Navigate, Route, Routes, useParams } from 'react-router';
import HomePage from './pages/HomePage';
import ProjectsPage from './pages/ProjectsPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ScrollManager from './components/ScrollManager';
import './index.css';

/** Anciennes URL /projects/:slug -> /projets/:slug (liens déjà partagés). */
function LegacyProjectRedirect() {
  const { slug } = useParams();
  return <Navigate to={`/projets/${slug ?? ''}`} replace />;
}

function App() {
  return (
    <>
      <ScrollManager />
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="projets" element={<ProjectsPage />} />
        <Route path="projets/:slug" element={<ProjectDetailPage />} />
        <Route path="projects/:slug" element={<LegacyProjectRedirect />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;
