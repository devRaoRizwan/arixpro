import { useParams } from 'react-router-dom';
import { portfolioProjects, projects, Project, type PortfolioCapability } from '../data/projects';
import { site } from '../data/site';
import { useSeo } from '../hooks/useSeo';
import NotFound from './NotFound';
import { ProjectDetailTemplate, type ProjectDetailFeature } from '../components/ProjectArtifact';
import ArixProProductDetail from './ArixProProductDetail';
import { arixProProducts } from '../data/arixproProducts';

interface WorkDetailViewProps {
  project: Project;
}

function WorkDetailView({ project }: WorkDetailViewProps) {
  const projectSeo = {
    jobharvester: {
      title: "JobHarvester | Automated Job Aggregation for Pakistan's Tech Market | ArixPro",
      description: "JobHarvester pulls tech jobs from across Pakistan's market into one live, searchable feed automatically, every day. Try the live demo.",
    },
    bomwatcher: {
      title: 'BOMWatcher | AI Software Bill of Materials for GitHub | ArixPro',
      description: 'BOMWatcher inventories AI models, SDKs and dependencies in a CycloneDX SBOM through GitHub Actions, without sending source code off GitHub.',
    },
    sitescopia: {
      title: 'SiteScopia | Website Health Checks with Proof & Fixes | ArixPro',
      description: 'SiteScopia checks any public website across search, accessibility, security, speed and domain. Every finding includes proof and a fix, in priority order. By ArixPro.',
    },
  }[project.slug] ?? {
    title: `${project.name} | ArixPro`,
    description: project.brief,
  }

  useSeo({
    title: projectSeo.title,
    description: projectSeo.description,
    canonical: `${site.url}/work/${project.slug}`,
    ogImage: `${site.url}/og-image.png`,
  });

  const nextIndex = (portfolioProjects.findIndex((item) => item.slug === project.slug) + 1) % portfolioProjects.length;
  const nextProject = portfolioProjects[nextIndex];
  const capabilities = project.category.split(' · ').filter((value): value is PortfolioCapability => (
    value === 'Web platform' ||
    value === 'Automation' ||
    value === 'Mobile app' ||
    value === 'Data pipeline' ||
    value === 'Developer tool' ||
    value === 'Website analysis' ||
    value === 'AI platform' ||
    value === 'E-commerce'
  ));
  const features: ProjectDetailFeature[] = project.builtPoints.slice(0, 3).map((item) => ({
    title: item.title,
    detail: item.detail,
    points: [],
  }));
  const solutionParagraphs = [
    project.builtPoints[0]?.detail ?? project.built[0] ?? project.description,
    project.builtPoints[1]?.detail ?? project.built[1] ?? project.brief,
  ];

  return (
    <ProjectDetailTemplate
      name={project.name}
      slug={project.slug}
      description={project.tagline}
      capabilities={capabilities}
      accent={project.accent}
      slides={project.slides}
      highlights={project.highlights}
      descriptionParagraphs={[project.description]}
      problemParagraphs={project.problemPoints.slice(0, 2)}
      problemPoints={project.problemPoints.slice(2)}
      solutionParagraphs={solutionParagraphs}
      features={features}
      steps={project.pipelineStages.map((stage) => ({ title: stage.title, detail: stage.detail }))}
      stack={project.stack}
      nextProject={nextProject}
    />
  );
}

export default function WorkDetail() {
  const { slug } = useParams<{ slug: string }>();
  const arixProProduct = arixProProducts.find((product) => product.slug === slug);
  if (arixProProduct) {
    return <ArixProProductDetail product={arixProProduct} />;
  }

  const projectIndex = projects.findIndex((p) => p.slug === slug);
  const project = projectIndex !== -1 ? projects[projectIndex] : null;

  if (!project) {
    return <NotFound />;
  }

  return <WorkDetailView project={project} />;
}
