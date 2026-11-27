import type { CSSProperties } from 'react'

const iconAssets = import.meta.glob<string>('../../icons/**/*.svg', {
  eager: true,
  query: '?raw',
  import: 'default',
})

interface InlineIconProps {
  category: 'tech' | 'ui'
  name: string
  size: number
  className?: string
}

const techIconByLabel: Record<string, string> = {
  Python: 'python',
  Django: 'django',
  'Django REST Framework': 'django',
  FastAPI: 'fastapi',
  Flask: 'flask',
  PostgreSQL: 'postgresql',
  Redis: 'redis',
  MongoDB: 'mongodb',
  Celery: 'celery',
  RabbitMQ: 'rabbitmq',
  Docker: 'docker',
  AWS: 'amazonwebservices',
  'GitHub Actions': 'githubactions',
  GitHub: 'github',
  React: 'react',
  'React 19': 'react',
  TypeScript: 'typescript',
  OpenAPI: 'openapiinitiative',
}

export default function InlineIcon({
  category,
  name,
  size,
  className,
}: InlineIconProps) {
  const assetPath = `../../icons/${category}/${name}.svg`
  const svg = iconAssets[assetPath]

  if (!svg) {
    throw new Error(`Missing inline icon asset: ${assetPath}`)
  }

  const style: CSSProperties = { width: size, height: size }
  const decorativeSvg = svg
    .replace(/\srole="img"/g, '')
    .replace(/<title>.*?<\/title>/g, '')

  return (
    <span
      className={`inline-icon${className ? ` ${className}` : ''}`}
      style={style}
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: decorativeSvg }}
    />
  )
}

export function TechMark({
  label,
  size = 26,
  iconName,
}: {
  label: string
  size?: number
  iconName?: string
}) {
  const resolvedIcon = iconName ?? techIconByLabel[label]

  return (
    <span className="tech-mark">
      {resolvedIcon && <InlineIcon category="tech" name={resolvedIcon} size={size} />}
      <span>{label}</span>
    </span>
  )
}
