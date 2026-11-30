import type { CSSProperties, HTMLAttributes } from 'react'
import {
  ArrowLeftRight,
  FileCode2,
  Globe as GlobeIcon,
  RefreshCw,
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
  'GitHub Actions': 'github-actions',
  'React Native': 'react-native',
  'WordPress': 'wordpress',
  'Flutter': 'flutter',
  'iOS': 'ios',
  'Android': 'android',
  Chatbots: 'chatbot',
  GitHub: 'github',
  React: 'react',
  'React 19': 'react',
  TypeScript: 'typescript',
  OpenAPI: 'openapiinitiative',
  Selenium: 'selenium',
  JWT: 'jwt',
  Stripe: 'stripe',
  'Tailwind CSS': 'tailwind-css',
  Vite: 'vite',
  Cloudflare: 'cloudflare',
  Render: 'render',
  Vercel: 'vercel',
  WhatsApp: 'whatsapp',
  Dart: 'dart',
  Swift: 'swift',
  Kotlin: 'kotlin',
  JavaScript: 'javascript',
  HTML5: 'html5',
  CSS: 'css',
  XML: 'xml',
  LangChain: 'langchain',
}

const fallbackIconByLabel: Record<string, LucideIcon> = {
  'Static Prerendering': FileCode2,
  'Query Optimization': Zap,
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
  const htmlKey = `_${'_'}html`
  const markupProps = {
    dangerouslySetInnerHTML: { [htmlKey]: decorativeSvg },
  } as HTMLAttributes<HTMLSpanElement> & { dangerouslySetInnerHTML: Record<string, string> }

  return (
    <span
      {...markupProps}
      className={`inline-icon${className ? ` ${className}` : ''}`}
      style={style}
      aria-hidden="true"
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
