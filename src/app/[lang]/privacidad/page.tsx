import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { alternates, getDictionary, hasLocale, localePath } from "@/lib/i18n";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacidad">): Promise<Metadata> {
  const { lang } = await params;
  const t = await getDictionary(lang);
  if (!hasLocale(lang)) return {};
  return { title: `${t.privacidad.titulo} | Nesys`, alternates: alternates(lang, "privacidad") };
}

export default async function Privacidad({ params }: PageProps<"/[lang]/privacidad">) {
  const { lang } = await params;
  const t = (await getDictionary(lang)).privacidad;
  if (!hasLocale(lang)) return null;
  return (
    <Container className="py-18 lg:py-20">
      <h1 className="text-h1 text-tinta">{t.titulo}</h1>
      <div className="mt-8 flex flex-col gap-4">
        {t.parrafos.map((p) => (
          <p key={p} className="text-body max-w-[65ch] text-texto-secundario">
            {p}
          </p>
        ))}
      </div>
      <p className="mt-12">
        <Link href={localePath(lang)} className="text-body-sm text-cian underline underline-offset-4">
          {t.volver}
        </Link>
      </p>
    </Container>
  );
}
