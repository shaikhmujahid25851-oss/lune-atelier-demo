type P = { className?: string };

export function InstagramIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.3" cy="6.7" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
export function FacebookIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M13.5 21v-7.5h2.6l.4-3h-3V8.7c0-.9.3-1.5 1.600-1.500h1.500V4.500c-.3 0-1.200-.1-2.200-.1-2.200 0-3.700 1.300-3.700 3.800v2.300H8v3h2.700V21h2.800Z" />
    </svg>
  );
}
export function PinterestIcon({ className = "h-4 w-4" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M11 16.5 12.800 9M9.200 12.300c.3-2.700 4.800-3.500 5.500-.9.500 2-1 3.800-2.800 3.300" />
    </svg>
  );
}
export function WhatsAppIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 2.100a9.900 9.900 0 0 0-8.500 14.900L2 22l5.200-1.400A9.900 9.900 0 1 0 12 2.100Zm0 18a8.100 8.100 0 0 1-4.200-1.200l-.3-.2-3 .8.8-2.900-.2-.3A8.100 8.100 0 1 1 12 20.100Zm4.500-6c-.2-.1-1.500-.7-1.700-.8-.2-.1-.4-.1-.6.100l-.8 1c-.1.200-.3.200-.5.100-1.500-.7-2.500-1.300-3.400-2.900-.3-.4.300-.4.800-1.400.1-.2 0-.3 0-.5l-.8-1.800c-.2-.5-.4-.4-.6-.4h-.5c-.2 0-.5.100-.7.300-.7.700-1 1.500-.9 2.400.2 1 .7 2 1.700 3.100 1.800 2 3.300 2.700 5 3.100.6.200 1.700.1 2.100-.5.300-.5.300-1 .2-1.100-.1-.1-.2-.2-.4-.3Z" />
    </svg>
  );
}
