import type { ArixProProduct } from '../data/arixproProducts'
import { portfolioProjects, type PortfolioCapability } from '../data/projects'
import { site } from '../data/site'
import { useSeo } from '../hooks/useSeo'
import { ProjectDetailTemplate, type ProjectDetailFeature } from '../components/ProjectArtifact'

export default function ArixProProductDetail({ product }: { product: ArixProProduct }) {
  const currentIndex = portfolioProjects.findIndex((item) => item.slug === product.slug)
  const nextProject = portfolioProjects[(currentIndex + 1) % portfolioProjects.length]
  const capabilities = product.category.split(' · ').filter((value): value is PortfolioCapability => (
    value === 'Web platform' ||
    value === 'Automation' ||
    value === 'Mobile app' ||
    value === 'Data pipeline' ||
    value === 'Developer tool' ||
    value === 'Website analysis' ||
    value === 'AI platform' ||
    value === 'E-commerce'
  ))
  const features: ProjectDetailFeature[] = product.featureCards
    ? product.featureCards.map((feature) => ({
        title: feature.title,
        detail: feature.detail,
        points: feature.checks,
      }))
    : product.features.slice(0, 3).map((feature) => ({
      title: feature.split(/[.:;]/)[0].trim().split(/\s+/).slice(0, 2).join(' '),
        detail: feature,
        points: [],
      }))
  const solutionParagraphs = product.builtParagraphs ?? [
    product.keyDecisions[0] ?? product.features[0] ?? product.oneLiner,
    product.keyDecisions[1] ?? product.features[1] ?? product.whatItIs,
  ]

  useSeo({
    title: product.title,
    description: `ArixPro product demo: ${product.oneLiner} Explore its workflow, features, target stack and demo scope.`,
    canonical: `${site.url}/work/${product.slug}`,
    ogImage: `${site.url}/og-image.png`,
  })

  return (
    <ProjectDetailTemplate
      name={product.name}
      slug={product.slug}
      description={product.oneLiner}
      capabilities={capabilities}
      accent={product.accent}
      slides={product.slides}
      highlights={product.highlights}
      descriptionParagraphs={[product.whatItIs]}
      problemParagraphs={product.problemParagraphs ?? []}
      problemPoints={[]}
      solutionParagraphs={solutionParagraphs}
      features={features}
      steps={product.howItWorks.map((step) => ({ title: step.title, detail: step.detail }))}
      stack={product.technologies}
      nextProject={nextProject}
    />
  )
}
