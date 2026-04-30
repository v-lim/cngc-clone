import type { SVGProps } from "react";

export function PhoneIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

export function MailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  );
}

export function MapPinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  );
}

export function MenuIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" {...props}>
      <line x1="3" y1="6" x2="21" y2="6" />
      <line x1="3" y1="12" x2="21" y2="12" />
      <line x1="3" y1="18" x2="21" y2="18" />
    </svg>
  );
}

export function ChevronLeftIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="15 18 9 12 15 6" />
    </svg>
  );
}

export function ChevronRightIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="9 18 15 12 9 6" />
    </svg>
  );
}

export function ChevronUpIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <polyline points="18 15 12 9 6 15" />
    </svg>
  );
}

export function ChatBubbleIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 5.92 2 10.74c0 2.7 1.42 5.13 3.66 6.79V22l4-2.4c.74.15 1.52.23 2.34.23 5.52 0 10-3.92 10-8.74S17.52 2 12 2z" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95z" />
    </svg>
  );
}

export function LinkedInIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zM8.34 17H5.67V9.5h2.67V17zM7 8.31a1.55 1.55 0 1 1 0-3.1 1.55 1.55 0 0 1 0 3.1zM18.34 17h-2.67v-3.92c0-.93-.02-2.13-1.3-2.13-1.3 0-1.5 1.02-1.5 2.07V17h-2.67V9.5h2.56v1.03h.04c.36-.68 1.23-1.4 2.53-1.4 2.71 0 3.21 1.78 3.21 4.1V17z" />
    </svg>
  );
}

export function TelegramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.4-1.13 7.18-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.93-2.23-1.5-.99-.65-.35-1 .22-1.59.15-.15 2.71-2.48 2.76-2.69.01-.03.01-.13-.05-.18s-.16-.04-.22-.02c-.1.02-1.6 1.02-4.5 2.99-.43.29-.81.44-1.16.43-.38-.01-1.11-.22-1.65-.39-.66-.22-1.18-.34-1.14-.71.02-.2.27-.4.74-.6 2.92-1.27 4.86-2.1 5.83-2.51 2.78-1.16 3.36-1.36 3.74-1.36.08 0 .27.02.39.13.1.08.12.19.13.27-.01.06.01.24-.01.38z" />
    </svg>
  );
}

export function YouTubeIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.5 12 3.5 12 3.5s-7.5 0-9.4.6A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.6 9.4.6 9.4.6s7.5 0 9.4-.6a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}

export function LineIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M19.36 4.64C17.4 2.66 14.8 1.6 12 1.6S6.6 2.66 4.64 4.64C2.66 6.6 1.6 9.2 1.6 12c0 4.95 3.71 9.07 8.5 9.71.21.03.43-.03.59-.16.16-.13.26-.34.27-.55l.06-1.34c.01-.16-.05-.31-.16-.42-.11-.11-.27-.17-.42-.16-3.18.27-5.84-1.69-6.43-4.66-.59-2.97 1.18-5.85 4.07-6.6.43-.11.6-.62.31-.95-.18-.21-.45-.29-.71-.21C3.61 8.6 1.6 11.74 2.42 14.8s4.04 4.92 7.46 4.49c.43-.05.86-.13 1.26-.24.41-.11.83.06 1.05.41l.46.71c.13.21.36.34.6.34.05 0 .09 0 .14-.02.32-.07.55-.36.55-.69 0-3.86 0-7.72.01-11.58.01-.27.01-.53.01-.8 0-.05.01-.09 0-.14-.01-1.65-1.34-3-3-3-.05 0-.1 0-.16.01-2.83.21-5.05 2.45-5.27 5.27v.06c0 .1.01.21.02.31.06.96.36 1.85.85 2.61.07.11.16.2.26.27.18.13.4.16.61.07.21-.09.36-.27.4-.49l.21-1.34c.04-.27-.07-.55-.29-.7-.45-.32-.74-.85-.79-1.41V8c.04-.4.16-.79.36-1.13.55-.96 1.62-1.6 2.79-1.62.07 0 .14 0 .2.01 1.42.06 2.61.97 3.05 2.27.04.13.07.27.09.41.06.34.05.69-.04 1.03-.05.21-.13.41-.23.6-.09.18-.21.34-.34.49-.27.31-.61.55-1 .69-.39.14-.81.18-1.21.12-.4-.06-.79-.21-1.13-.43-.34-.22-.62-.51-.83-.85-.21-.34-.34-.73-.39-1.13-.05-.4-.01-.81.11-1.19.12-.39.32-.74.59-1.03.27-.29.6-.51.97-.65.37-.14.77-.19 1.16-.16.39.04.77.16 1.11.36.34.2.62.47.85.79.22.32.38.69.46 1.08.08.39.07.79-.02 1.18-.05.21-.13.41-.23.6-.04.07-.05.16-.04.24.01.08.05.16.11.21.06.05.13.08.21.08h.04c.08 0 .16-.04.21-.1.05-.06.07-.14.07-.21-.01-.27-.05-.55-.13-.81-.18-.59-.51-1.13-.96-1.55-.45-.42-1-.71-1.59-.85-.59-.14-1.21-.13-1.79.04-.59.16-1.13.46-1.58.86-.45.41-.79.93-1 1.51-.21.58-.27 1.21-.18 1.83.09.62.32 1.21.66 1.72.34.51.79.94 1.31 1.25.52.31 1.11.5 1.71.55.6.05 1.21-.04 1.78-.27.57-.23 1.07-.6 1.46-1.07.39-.46.66-1.02.79-1.61.13-.6.13-1.21-.01-1.81 0-.04-.01-.08-.02-.11.71.99 1.13 2.21 1.13 3.51 0 1.78-.71 3.4-1.86 4.59-1.16 1.18-2.78 1.92-4.55 1.92-3.55 0-6.43-2.88-6.43-6.43 0-3.55 2.88-6.43 6.43-6.43.84 0 1.65.16 2.39.45.21.07.42.05.59-.07.18-.13.27-.32.27-.55v-.86c0-.27-.18-.51-.45-.6-.84-.27-1.71-.41-2.59-.41C7.45 1.6 1.6 7.45 1.6 14.6c0 3.55 1.43 6.79 3.74 9.12-.01 0-.01.04-.01.07v.04l1.18 1.18c.05.05.13.07.21.07s.16-.04.21-.09c.04-.04.07-.1.07-.16v-.04c2.31-2.31 5.55-3.74 9.12-3.74 7.15 0 13-5.85 13-13 0-2.79-1.06-5.39-3.04-7.36z" />
    </svg>
  );
}

export function WeChatIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M9.5 4C5.36 4 2 6.91 2 10.5c0 2.05 1.1 3.86 2.81 5.04L4 18l2.62-1.4c.92.27 1.9.4 2.88.4.27 0 .54-.02.81-.04C9.94 16.36 9.5 15.46 9.5 14.5c0-2.76 2.91-5 6.5-5 .27 0 .54.01.81.04C16.06 7.4 13.06 4 9.5 4zM7 8.5c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm5 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zM16 11c-3.31 0-6 2.24-6 5 0 1.54.85 2.9 2.18 3.81L11.5 21l1.81-.97c.55.16 1.13.24 1.69.24 3.31 0 6-2.24 6-5s-2.69-4.27-6-4.27zm-2 3c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1zm4 0c.55 0 1 .45 1 1s-.45 1-1 1-1-.45-1-1 .45-1 1-1z" />
    </svg>
  );
}

export function ArrowDownIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" {...props}>
      <line x1="12" y1="5" x2="12" y2="19" />
      <polyline points="19 12 12 19 5 12" />
    </svg>
  );
}
