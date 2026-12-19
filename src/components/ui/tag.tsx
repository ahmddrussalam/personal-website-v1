export function Tag({ children }: { children: React.ReactNode }) {
  return (
    <li className="rounded-full border border-line px-3 py-1 font-mono text-[12px] text-ink-soft">{children}</li>
  );
}
