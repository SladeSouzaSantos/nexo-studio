interface SectionHeaderProps {
  readonly id: string;
  readonly label?: string;
  readonly title: string;
  readonly description?: string;
}

export function SectionHeader({ id, label, title, description }: SectionHeaderProps) {
  return (
    <div className="nexo-section-header">
      {label && <p className="nexo-eyebrow">{label}</p>}
      <h2 id={id} className="nexo-section-title">{title}</h2>
      {description && <p className="nexo-section-intro">{description}</p>}
    </div>
  );
}
