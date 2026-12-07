export function GlobalBackground() {
  return (
    <div
      aria-hidden="true"
      className="ambient-background pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 360 600"
        fill="none"
        className="botanical-ornament botanical-ornament--right text-botanical"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1.15" strokeLinecap="round" opacity=".68">
          <path d="M180 610C177 513 204 441 187 355c-13-66 10-135 1-237" />
          <path d="M187 415c-44-42-81-51-119-59M188 356c40-42 72-55 114-65M185 292c-36-38-54-80-62-126M190 251c39-29 58-65 67-104M186 177c-19-26-31-52-36-83" />
          <path d="M124 356c-11-34-35-49-62-52 2 27 20 46 62 52ZM146 376c-31-11-57-5-77 13 24 15 50 12 77-13ZM242 306c18-30 43-40 70-35-8 27-28 41-70 35ZM224 327c32-5 57 6 73 28-26 10-51 2-73-28ZM125 166c-25-16-36-39-32-65 24 11 36 31 32 65ZM140 186c-28-1-48 13-59 37 25 6 46-7 59-37ZM256 148c21-21 28-46 17-70-20 16-28 39-17 70ZM244 169c28-7 50 3 66 24-23 12-47 4-66-24Z" />
          <path d="M148 95c-15-23-16-46-3-68 17 18 20 41 3 68ZM216 209c17-20 20-43 8-66-19 17-24 39-8 66Z" />
        </g>
      </svg>
      <svg
        viewBox="0 0 360 600"
        fill="none"
        className="botanical-ornament botanical-ornament--left text-gold"
        aria-hidden="true"
      >
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity=".6">
          <path d="M180 610c-3-104 22-170 5-263-11-61 3-123 0-210M185 408c-48-35-83-39-127-30M184 355c40-43 72-54 119-50M184 284c-36-36-48-72-53-120M186 240c37-28 55-61 60-98" />
          <path d="M127 378c-16-30-40-41-68-36 10 25 30 38 68 36ZM235 342c17-26 41-35 69-27-11 24-32 34-69 27ZM132 177c-22-20-29-44-19-70 20 15 27 38 19 70ZM248 159c21-18 30-42 21-67-21 14-29 37-21 67Z" />
        </g>
      </svg>
    </div>
  );
}

