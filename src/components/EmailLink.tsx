import type { ReactNode } from 'react'

interface Props {
  email: string
  className?: string
  children: ReactNode
}

// Phones always have an email app for mailto: links. Many computers don't (people who use
// Gmail in a browser), so there the link opens a new Gmail message in a new tab instead.
const isPhoneOrTablet = () =>
  typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches

export const gmailComposeUrl = (email: string) =>
  `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`

export function EmailLink({ email, className, children }: Props) {
  if (isPhoneOrTablet()) {
    return (
      <a href={`mailto:${email}`} className={className}>
        {children}
      </a>
    )
  }
  return (
    <a href={gmailComposeUrl(email)} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  )
}
