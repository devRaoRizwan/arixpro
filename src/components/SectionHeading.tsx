interface SectionHeadingProps {
  label: string
  title?: string
  note?: string
  number?: string
  labelClassName?: string
}

export default function SectionHeading({ label, title, note, labelClassName = 'section-label' }: SectionHeadingProps) {
  return (
    <div className="section-heading">
      <p className={labelClassName}>
        <span>{label}</span>
      </p>
      {title && <h2>{title}</h2>}
      {note && <p className="section-note">{note}</p>}
    </div>
  )
}
