interface QuatrefoilOrnamentProps {
  className?: string;
}

export function QuatrefoilOrnament({ className = '' }: QuatrefoilOrnamentProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 2C14.1 2 15.8 3.5 16.1 5.5C18.5 5.8 20.2 7.8 20.2 10.2C20.2 10.8 20.1 11.4 19.9 12C20.1 12.6 20.2 13.2 20.2 13.8C20.2 16.2 18.5 18.2 16.1 18.5C15.8 20.5 14.1 22 12 22C9.9 22 8.2 20.5 7.9 18.5C5.5 18.2 3.8 16.2 3.8 13.8C3.8 13.2 3.9 12.6 4.1 12C3.9 11.4 3.8 10.8 3.8 10.2C3.8 7.8 5.5 5.8 7.9 5.5C8.2 3.5 9.9 2 12 2Z"
        stroke="currentColor"
        strokeWidth="1.25"
      />
      <circle cx="12" cy="12" r="2.2" fill="currentColor" />
    </svg>
  );
}
