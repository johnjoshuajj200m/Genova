import type { SVGProps } from 'react'

type IconProps = SVGProps<SVGSVGElement> & { title?: string }

function SvgIcon({ title, children, className = 'h-5 w-5', ...props }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden={title ? undefined : true}
      role={title ? 'img' : undefined}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      {children}
    </svg>
  )
}

export function IconSearch(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.5-3.5" />
    </SvgIcon>
  )
}

export function IconBell(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M6 9a6 6 0 0 1 12 0c0 7 3 7 3 7H3s3 0 3-7" />
      <path d="M10 19a2 2 0 0 0 4 0" />
    </SvgIcon>
  )
}

export function IconMessage(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 1 1 18 0Z" />
    </SvgIcon>
  )
}

export function IconHeart(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M12 20s-7-4.4-7-9.2A3.8 3.8 0 0 1 12 7.5a3.8 3.8 0 0 1 7 3.3C19 15.6 12 20 12 20Z" />
    </SvgIcon>
  )
}

export function IconBookmark(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M7 4h10v17l-5-3-5 3V4Z" />
    </SvgIcon>
  )
}

export function IconShare(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="18" cy="5" r="2.5" />
      <circle cx="6" cy="12" r="2.5" />
      <circle cx="18" cy="19" r="2.5" />
      <path d="m8.2 13.2 7.5 4.1M15.7 6.7l-7.5 4.1" />
    </SvgIcon>
  )
}

export function IconMore(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="5" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="1.4" fill="currentColor" stroke="none" />
    </SvgIcon>
  )
}

export function IconHome(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M4 10.5 12 4l8 6.5V20H4V10.5Z" />
      <path d="M9 20v-6h6v6" />
    </SvgIcon>
  )
}

export function IconCompass(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="12" r="9" />
      <path d="m15.5 8.5-2 5-5 2 2-5 5-2Z" />
    </SvgIcon>
  )
}

export function IconUsers(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="9" cy="9" r="3" />
      <circle cx="17" cy="10" r="2.5" />
      <path d="M3.5 19c1.2-3 3.4-4.5 5.5-4.5S13.3 16 14.5 19" />
      <path d="M14 14.5c1.6 0 3.2.9 4.5 3.5" />
    </SvgIcon>
  )
}

export function IconBook(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M5 5.5A2.5 2.5 0 0 1 7.5 3H19v16H7.5A2.5 2.5 0 0 0 5 21.5V5.5Z" />
      <path d="M5 19.5A2.5 2.5 0 0 1 7.5 17H19" />
    </SvgIcon>
  )
}

export function IconUser(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <circle cx="12" cy="9" r="3.5" />
      <path d="M5 20c1.4-3.5 3.8-5 7-5s5.6 1.5 7 5" />
    </SvgIcon>
  )
}

export function IconComment(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H9l-4 3V7a2 2 0 0 1 2-2Z" />
    </SvgIcon>
  )
}

export function IconClose(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M6 6 18 18M18 6 6 18" />
    </SvgIcon>
  )
}

export function IconFollow(props: IconProps) {
  return (
    <SvgIcon {...props}>
      <path d="M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z" />
      <path d="M4 20c1.5-3.5 4-5 8-5s6.5 1.5 8 5" />
    </SvgIcon>
  )
}
