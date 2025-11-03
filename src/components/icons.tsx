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
      <path d="M7 20h10" />
      <path d="M12 20V4" />
      <path d="M12 4H8" />
      <path d="M12 4h4" />
      <path d="M12 14H9" />
      <path d="M12 14h3" />
      <path d="M12 8H9" />
      <path d="M12 8h3" />

    </svg>
  );
}
