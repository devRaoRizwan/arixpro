import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { ChevronDown } from 'lucide-react'

interface CustomSelectProps {
  id: string
  name: string
  value: string
  options: string[]
  onChange: (value: string) => void
  required?: boolean
  invalid?: boolean
  describedBy?: string
  onBlur?: () => void
  buttonRef?: RefObject<HTMLButtonElement | null>
}

export default function CustomSelect({
  id,
  name,
  value,
  options,
  onChange,
  required = false,
  invalid = false,
  describedBy,
  onBlur,
  buttonRef,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false)
  const [activeIndex, setActiveIndex] = useState(Math.max(0, options.indexOf(value)))
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return

    const handlePointerDown = (event: PointerEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  const selectOption = (option: string) => {
    onChange(option)
    setOpen(false)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        setActiveIndex(Math.max(0, options.indexOf(value)))
        setOpen(true)
        return
      }

      const direction = event.key === 'ArrowDown' ? 1 : -1
      setActiveIndex((current) => (current + direction + options.length) % options.length)
      return
    }

    if ((event.key === 'Home' || event.key === 'End') && open) {
      event.preventDefault()
      setActiveIndex(event.key === 'Home' ? 0 : options.length - 1)
      return
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      if (open) {
        selectOption(options[activeIndex])
      } else {
        setActiveIndex(Math.max(0, options.indexOf(value)))
        setOpen(true)
      }
      return
    }

    if (event.key === 'Escape' && open) {
      event.preventDefault()
      setOpen(false)
    }
  }

  return (
    <div className="custom-select" ref={containerRef}>
      <input type="hidden" name={name} value={value} />
      <button
        ref={buttonRef}
        id={id}
        type="button"
        className="custom-select-trigger"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? `${id}-listbox` : undefined}
        aria-activedescendant={open ? `${id}-option-${activeIndex}` : undefined}
        aria-required={required || undefined}
        aria-invalid={invalid}
        aria-describedby={describedBy}
        onClick={() => {
          if (open) {
            setOpen(false)
          } else {
            setActiveIndex(Math.max(0, options.indexOf(value)))
            setOpen(true)
          }
        }}
        onKeyDown={handleKeyDown}
        onBlur={() => {
          setOpen(false)
          onBlur?.()
        }}
      >
        <span>{value || 'Select one'}</span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {open && (
        <ul
          id={`${id}-listbox`}
          className="custom-select-options"
          role="listbox"
          aria-labelledby={id}
        >
          {options.map((option, index) => (
            <li
              id={`${id}-option-${index}`}
              key={option}
              role="option"
              aria-selected={value === option}
              className={index === activeIndex ? 'is-active' : undefined}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseDown={(event) => event.preventDefault()}
              onClick={() => selectOption(option)}
            >
              {option}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
