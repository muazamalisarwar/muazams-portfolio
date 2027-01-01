import FadeIn from './FadeIn';

export default function SectionHeading({ number, label, title, description }: {
  number: string; label: string; title: string; description: string;
}) {
  return (
    <FadeIn y={36} className="section-heading">
      <div className="section-kicker"><span>{number}</span><span>{label}</span><i aria-hidden="true" /></div>
      <h2>{title}</h2>
      <p>{description}</p>
    </FadeIn>
  );
}
