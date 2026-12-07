export function LeafBullet({ className = "h-4 w-4" }: { className?: string }) {
  return <svg aria-hidden="true" className={className} fill="none" viewBox="0 0 24 24"><path d="M20.4 3.7C11.1 3.7 4.6 7.1 4.6 13c0 3.2 2.4 5.4 5.5 5.4 5.7 0 8.6-6.2 10.3-14.7Z" fill="currentColor"/><path d="M3.4 21c3.1-5.8 6.7-9.2 12-12.3" stroke="var(--v2-forest-deep)" strokeLinecap="round" strokeWidth="1.25"/></svg>;
}
