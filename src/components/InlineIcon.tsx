import type { CSSProperties } from 'react'
import {
  ArrowLeftRight,
  Cloud,
  CodeXml,
  CreditCard,
  FileCode2,
  FileJson2,
  Globe as GlobeIcon,
  KeyRound,
  PackageSearch,
  RefreshCw,
  Server,
  Wind,
  Zap,
  type LucideIcon,
} from 'lucide-react'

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

const fallbackIconByLabel: Record<string, LucideIcon> = {
  BeautifulSoup4: FileCode2,
  Selenium: CodeXml,
  Playwright: CodeXml,
  JWT: KeyRound,
  Stripe: CreditCard,
  'Tailwind CSS': Wind,
  'FastAPI / Django': Server,
  Vite: Zap,
  'Static Prerendering': FileCode2,
  Cloudflare: Cloud,
  'Query Optimization': Zap,
  Syft: PackageSearch,
  'CycloneDX 1.6': FileJson2,
  httpx: ArrowLeftRight,
  asyncio: RefreshCw,
  RDAP: GlobeIcon,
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
    if (category === 'ui' && name === 'globe') {
      return (
        <span
          className={`inline-icon${className ? ` ${className}` : ''}`}
          style={{ width: size, height: size }}
          aria-hidden="true"
        >
          <GlobeIcon width={size} height={size} focusable="false" strokeWidth={1.8} />
        </span>
      )
    }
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
  category = 'tech',
}: {
  label: string
  size?: number
  iconName?: string
  category?: 'tech' | 'ui'
}) {
  const resolvedIcon = iconName ?? techIconByLabel[label]
  const FallbackIcon = fallbackIconByLabel[label]

  return (
    <span className="tech-mark">
      {resolvedIcon ? (
        <InlineIcon category={category} name={resolvedIcon} size={size} />
      ) : (
        FallbackIcon && (
          <FallbackIcon
            className="inline-icon"
            width={size}
            height={size}
            aria-hidden="true"
            focusable="false"
            strokeWidth={1.8}
          />
        )
      )}
      <span>{label}</span>
    </span>
  )
}
