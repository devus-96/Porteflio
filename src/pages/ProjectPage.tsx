import { Navigate, useParams } from 'react-router';
import ProjectHero from '../components/ProjectHero';
import { getProjectBySlug } from '../data/projects';

const ProjectPage = () => {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) return <Navigate to="/" replace />;

  return (
    <main className="flex flex-col">
      <ProjectHero project={project} />
    </main>
  );
};

export default ProjectPage;
