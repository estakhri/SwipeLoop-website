import Link from "next/link";

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label="SwipeLoop home">
      <svg aria-hidden="true" viewBox="0 0 38 38" width="38" height="38">
        <rect width="38" height="38" rx="12" fill="currentColor" />
        <path d="M12 13.5h9.5a5 5 0 0 1 0 10H17" fill="none" stroke="#11151a" strokeWidth="3.5" strokeLinecap="round" />
        <path d="m17.5 19-4.7 4.5 4.7 4.5" fill="none" stroke="#11151a" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span>SwipeLoop</span>
    </Link>
  );
}
