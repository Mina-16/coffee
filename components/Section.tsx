interface SectionProps {
  id: string;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const Section = ({ id, className, style, children }: SectionProps) => {
  return (
    <section id={id} className={className} style={style}>
      {children}
    </section>
  );
};

export default Section;