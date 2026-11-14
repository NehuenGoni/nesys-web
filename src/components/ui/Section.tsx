import { Container } from "./Container";

type Props = {
  id: string;
  /** id del título para aria-labelledby */
  labelledBy: string;
  tone?: "fondo" | "superficie" | "hielo";
  children: React.ReactNode;
  className?: string;
};

const tones = { fondo: "bg-fondo", superficie: "bg-superficie", hielo: "bg-hielo" } as const;

export function Section({ id, labelledBy, tone = "fondo", children, className = "" }: Props) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={`${tones[tone]} py-18 lg:py-20`}>
      <Container className={className}>{children}</Container>
    </section>
  );
}
