import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="focus-ring inline-flex shrink-0 items-center gap-2.5" aria-label="DreamPrompts home">
      <span className="grid h-9 w-9 place-items-center rounded-lg bg-[#0a241b] text-xs font-bold text-white" aria-hidden="true">DP</span>
      <span className="serif whitespace-nowrap text-[1.25rem] font-bold tracking-tight text-[#0a241b]">DreamPrompts</span>
    </Link>
  )
}
