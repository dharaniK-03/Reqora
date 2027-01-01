import type { ReactNode, SVGProps } from 'react';

const paths = {
  document: <><path d="M6 3h8l5 5v13H6z"/><path d="M14 3v6h5M9 13h7M9 17h7"/></>,
  mail: <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>,
  lock: <><rect x="5" y="10" width="14" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v3"/></>,
  eye: <><path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12Z"/><circle cx="12" cy="12" r="2.5"/></>,
  arrow: <><path d="M4 12h15m-6-6 6 6-6 6"/></>,
  back: <><path d="M20 12H5m6-6-6 6 6 6"/></>,
  bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9ZM10 20h4"/></>,
  check: <path d="m5 12 4 4L19 6"/>,
  circle: <><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/></>,
  emptyCircle: <circle cx="12" cy="12" r="9"/>,
  sparkle: <><path d="m12 3 2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5L12 3Z"/><path d="m19 2 .8 2.2L22 5l-2.2.8L19 8l-.8-2.2L16 5l2.2-.8Z"/></>,
  gavel: <><path d="m5 8 5-5 8 8-5 5zM9 12l-4 4m8-4 6 6M3 21h12"/></>,
  inbox: <><path d="M4 5h16v14H4zM4 13h5l2 3h2l2-3h5"/></>,
  badge: <><path d="m12 2 3 2 3.5.5L20 8l2 4-2 3-1.5 4-3.5.5-3 2-3-2-3.5-.5L4 15l-2-3 2-4 1.5-3.5L9 4Z"/><path d="m8 12 3 3 5-6"/></>,
  review: <><path d="M3 5h18v13H8l-5 3zM7 9h9M7 13h6"/></>,
  comment: <><rect x="3" y="4" width="18" height="15" rx="2"/><path d="M7 9h10M7 13h8"/></>,
  double: <><path d="m2 12 4 4 8-9m-3 8 2 2 9-10"/></>,
} satisfies Record<string, ReactNode>;

export type IconName = keyof typeof paths;
export function Icon({ name, ...props }: SVGProps<SVGSVGElement> & { name: IconName }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>{paths[name]}</svg>;
}
