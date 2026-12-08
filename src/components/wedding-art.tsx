type IllustrationProps = {
  className?: string;
};

export function MandapIllustration({ className }: IllustrationProps) {
  return (
    <svg
      aria-label="Traditional wedding mandap decorated with floral torans"
      className={className}
      role="img"
      viewBox="0 0 280 250"
      fill="none"
    >
      <g stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.4">
        <path d="M28 224h224M42 216V113c0-48 38-83 98-83s98 35 98 83v103" />
        <path d="M56 216v-99c0-39 31-68 84-68s84 29 84 68v99" />
        <path d="M39 112c15-3 27-12 33-27 8 15 21 24 36 27 12 3 22 3 32 0m-75 0c-1 12 2 22 8 29 6-7 9-17 8-29m27 0c-1 12 2 22 8 29 6-7 9-17 8-29" />
        <path d="M173 112c15-3 27-12 33-27 8 15 21 24 36 27m-75 0c-1 12 2 22 8 29 6-7 9-17 8-29m27 0c-1 12 2 22 8 29 6-7 9-17 8-29" />
        <path d="M74 216v-58h24v58m84 0v-58h24v58M68 158h36m72 0h36M63 216h46m62 0h46" />
        <path d="M116 216v-39h48v39m-42-39c0-15 8-25 18-25s18 10 18 25" />
        <path d="M109 177h62m-56-7h50M120 159h40" />
      </g>
      <g
        className="art-gold"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      >
        <path d="M140 14v20m-10-10h20M54 111c13-2 23-10 31-23 8 13 19 21 34 24m46-1c15-3 26-11 34-24 8 13 18 21 31 23" />
        <path d="M69 139h25m-13-12v25m105-13h25m-13-12v25M108 152h64M112 187h56" />
        <circle cx="85" cy="82" r="4" />
        <circle cx="195" cy="82" r="4" />
        <circle cx="140" cy="50" r="4" />
        <path d="M48 231h184m-160 8h136" />
      </g>
    </svg>
  );
}

export function DiyaIllustration({ className }: IllustrationProps) {
  return (
    <svg aria-hidden="true" className={className} viewBox="0 0 80 66" fill="none">
      <path
        className="art-gold"
        d="M40 5c-10 11-8 19 0 24 8-5 10-13 0-24Z"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        d="M12 37c7 12 17 19 28 19s21-7 28-19c-15 4-41 4-56 0Zm9 22h38"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
      <path
        className="art-gold"
        d="M32 36c5 2 11 2 16 0m-24 8c10 5 22 5 32 0"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="2"
      />
    </svg>
  );
}
