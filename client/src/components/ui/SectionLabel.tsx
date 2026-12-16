export function SectionLabel({ children, dark = false }: { children: string; dark?: boolean }) {
  return (
    <div className={`section-label ${dark ? "section-label-dark" : ""}`}>
      <span className="section-label-line" />
      <span>{children}</span>
    </div>
  );
}
