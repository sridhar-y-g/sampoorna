import type { SVGProps } from 'react';

export function LeafIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 4 13V8a7.999 7.999 0 0 1 10.27-7.55 7.002 7.002 0 0 1 5.73 9.55" />
      <path d="M11 20v-8" />
      <path d="M4 13a4 4 0 0 0 4 4h3" />
    </svg>
  );
}
