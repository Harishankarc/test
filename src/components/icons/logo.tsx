import * as React from 'react';

export function Logo(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M12 2.69c-3.14 3.14-6 6.29-6 9.31a6 6 0 0 0 12 0c0-3.02-2.86-6.17-6-9.31z" />
      <path d="M12 10v4" />
      <path d="M10 12h4" />
    </svg>
  );
}
