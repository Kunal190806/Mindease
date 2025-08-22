export function CalmingBackground() {
  return (
    <div
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute left-[max(50%,25rem)] top-0 h-[60rem] w-[120rem] -translate-x-1/2 bg-gradient-to-br from-primary/10 to-transparent blur-3xl" />
      <div className="absolute bottom-0 left-0">
        <svg
          width="404"
          height="404"
          fill="none"
          viewBox="0 0 404 404"
          className="text-primary/10"
        >
          <defs>
            <pattern
              id="85737c0e-0916-41d7-917f-596dc77fa26d"
              x="0"
              y="0"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <rect
                x="0"
                y="0"
                width="4"
                height="4"
                className="text-primary/20"
                fill="currentColor"
              ></rect>
            </pattern>
          </defs>
          <rect
            width="404"
            height="404"
            fill="url(#85737c0e-0916-41d7-917f-596dc77fa26d)"
          ></rect>
        </svg>
      </div>
    </div>
  );
}
