import type { ReactNode } from 'react'

interface IconProps {
  size?: number
}

interface IconBaseProps extends IconProps {
  children: ReactNode
}

function StrokeIcon({ size = 22, children }: IconBaseProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  )
}

function FillIcon({ size = 22, children }: IconBaseProps) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      {children}
    </svg>
  )
}

export function SearchIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <circle cx="11" cy="11" r="7" />
      <path d="m16.5 16.5 4.5 4.5" />
    </StrokeIcon>
  )
}

export function CloseIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M6 6l12 12M18 6 6 18" />
    </StrokeIcon>
  )
}

export function SlidersIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M4 8h9M19 8h1M4 16h1M11 16h9" />
      <circle cx="16" cy="8" r="2.5" />
      <circle cx="8" cy="16" r="2.5" />
    </StrokeIcon>
  )
}

export function SunIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4" />
    </StrokeIcon>
  )
}

export function MoonIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />
    </StrokeIcon>
  )
}

export function SettingsIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <circle cx="12" cy="12" r="3" />
      <path d="M9.7 4.1a2.3 2.3 0 0 1 4.6 0 2.3 2.3 0 0 0 3.3 1.9 2.3 2.3 0 0 1 2.3 4 2.3 2.3 0 0 0 0 3.9 2.3 2.3 0 0 1-2.3 4 2.3 2.3 0 0 0-3.3 1.9 2.3 2.3 0 0 1-4.6 0 2.3 2.3 0 0 0-3.3-1.9 2.3 2.3 0 0 1-2.3-4 2.3 2.3 0 0 0 0-3.9 2.3 2.3 0 0 1 2.3-4 2.3 2.3 0 0 0 3.3-1.9" />
    </StrokeIcon>
  )
}

export function ChevronDownIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="m6 9 6 6 6-6" />
    </StrokeIcon>
  )
}

export function ChevronLeftIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="m15 6-6 6 6 6" />
    </StrokeIcon>
  )
}

export function ChevronRightIcon({ size }: IconProps) {
  return (
    <StrokeIcon size={size}>
      <path d="m9 6 6 6-6 6" />
    </StrokeIcon>
  )
}

export function PauseIcon({ size }: IconProps) {
  return (
    <FillIcon size={size}>
      <path d="M7.5 5A1.5 1.5 0 0 1 9 6.5v11a1.5 1.5 0 0 1-3 0v-11A1.5 1.5 0 0 1 7.5 5m9 0A1.5 1.5 0 0 1 18 6.5v11a1.5 1.5 0 0 1-3 0v-11A1.5 1.5 0 0 1 16.5 5" />
    </FillIcon>
  )
}

export function PlayIcon({ size }: IconProps) {
  return (
    <FillIcon size={size}>
      <path d="M8 6.3v11.4a1.3 1.3 0 0 0 2 1.1l8.6-5.7a1.3 1.3 0 0 0 0-2.2L10 5.2a1.3 1.3 0 0 0-2 1.1" />
    </FillIcon>
  )
}

export function HeartIcon({ size }: IconProps) {
  return (
    <FillIcon size={size}>
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M1 9.5C1 5.91017 3.91015 3 7.5 3C9.24701 3 10.8329 3.68982 12 4.80968C13.1671 3.68982 14.753 3 16.5 3C20.0898 3 23 5.91017 23 9.5C23 12.6341 21.164 15.4994 19.0231 17.6615C16.8724 19.8335 14.2421 21.4718 12.3154 22.1121C12.1106 22.1801 11.8894 22.1801 11.6846 22.1121C9.75788 21.4718 7.12761 19.8335 4.97692 17.6615C2.83596 15.4994 1 12.6341 1 9.5ZM7.5 5C5.01472 5 3 7.01473 3 9.5C3 11.8659 4.41404 14.2506 6.39808 16.2543C8.24453 18.119 10.4368 19.5021 12 20.1011C13.5632 19.5021 15.7555 18.119 17.6019 16.2543C19.586 14.2506 21 11.8659 21 9.5C21 7.01473 18.9853 5 16.5 5C14.9789 5 13.6337 5.75379 12.8176 6.91266C12.6303 7.17865 12.3253 7.3369 12 7.3369C11.6747 7.3369 11.3697 7.17865 11.1824 6.91266C10.3663 5.75379 9.02112 5 7.5 5Z"
      />
    </FillIcon>
  )
}

export function HeartFilledIcon({ size }: IconProps) {
  return (
    <FillIcon size={size}>
      <path
        d="M7.5 4C4.46244 4 2 6.46245 2 9.5C2 15 8.5 20 12 21.1631C15.5 20 22 15 22 9.5C22 6.46245 19.5375 4 16.5 4C14.6398 4 12.9953 4.92345 12 6.3369C11.0047 4.92345 9.36015 4 7.5 4Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </FillIcon>
  )
}
