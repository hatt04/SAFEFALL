import type { SVGProps } from "react";

export const Logo = (props: SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    <path d="M12 11.1c.5-.6 1.2-1.1 2.1-1.1 1.5 0 2.9 1.4 2.9 3.2 0 2.2-2.3 4.2-5 5.8-2.7-1.6-5-3.6-5-5.8 0-1.8 1.4-3.2 2.9-3.2.9 0 1.6.5 2.1 1.1z" />
  </svg>
);
