type Props = {
  children: React.ReactNode;
  className?: string;
};

export default function PageSection({ children, className = "" }: Props) {
  return (
    <section className={`mx-auto max-w-5xl px-5 sm:px-8 ${className}`}>
      {children}
    </section>
  );
}
