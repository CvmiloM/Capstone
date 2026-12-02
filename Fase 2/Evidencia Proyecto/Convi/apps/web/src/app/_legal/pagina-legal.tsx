import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import mascota from "@/assets/convi-favicon.png";
import { figtree } from "../fuente-publica";
import { EntradasAlBajar } from "../_landing/entradas";
import "../_landing/landing.css";

/*
 * Estructura común de las páginas de Privacidad y Términos: el encabezado
 * tinta de la landing con las tarjetas "en corto", el índice fijo a la
 * izquierda y los apartados en una columna de lectura.
 */
export type TarjetaEnCorto = { titulo: string; texto: string; clase: string };
export type Apartado = { id: string; titulo: string; contenido: ReactNode };

const claseEnlace =
  "underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-current";

export function Lista({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-4 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3">
          <span
            aria-hidden="true"
            className="mt-[0.7em] size-2 shrink-0 rounded-full bg-verde"
          />
          <span className="text-pretty">{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function EnlaceTexto({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  return (
    <Link href={href} className="font-semibold underline underline-offset-4">
      {children}
    </Link>
  );
}

export function PaginaLegal({
  titulo,
  bajada,
  actualizada,
  enCorto,
  apartados,
}: {
  titulo: string;
  bajada: string;
  actualizada: string;
  enCorto: TarjetaEnCorto[];
  apartados: Apartado[];
}) {
  return (
    <div
      className={`${figtree.variable} lp-pagina flex flex-1 flex-col font-cuerpo`}
    >
      <header className="pb-[var(--seccion)] text-crema">
        <nav aria-label="Principal" className="lp-barra">
          <Link
            href="/"
            aria-label="Convi, inicio"
            className="rounded-full focus-visible:outline-2 focus-visible:outline-crema"
          >
            <Image
              src={mascota}
              alt=""
              priority
              sizes="48px"
              className="block size-12"
            />
          </Link>
          <Link href="/" className={`lp-acceso ${claseEnlace}`}>
            Volver al inicio
          </Link>
        </nav>
        <div className="grid gap-10 px-[var(--margen)] pt-[var(--seccion)] lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h1
              data-entra="0"
              className="text-[length:var(--t-display)] leading-[0.9] font-extrabold tracking-[-0.03em]"
            >
              {titulo}
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p
              data-entra="1"
              className="text-[length:var(--t-frase)] leading-snug text-pretty"
            >
              {bajada}
            </p>
            <p
              data-entra="2"
              className="mt-4 text-[length:var(--t-chico)] text-crema/75"
            >
              Actualizada el {actualizada}.
            </p>
          </div>
        </div>

        <ul
          aria-label="En corto"
          className="mt-[var(--seccion)] grid gap-4 px-[var(--margen)] md:grid-cols-2 xl:grid-cols-4"
        >
          {enCorto.map(({ titulo: tituloTarjeta, texto, clase }, i) => (
            <li
              key={tituloTarjeta}
              data-entra={String(i)}
              className={`${clase} flex flex-col gap-3 rounded-t-[14px] px-6 pt-6 pb-8`}
            >
              <p className="text-[length:var(--t-frase)] leading-tight font-extrabold text-balance">
                {tituloTarjeta}
              </p>
              <p className="text-pretty">{texto}</p>
            </li>
          ))}
        </ul>
      </header>

      <main className="flex-1 bg-crema px-[var(--margen)] py-[var(--seccion)]">
        <div className="grid gap-12 lg:grid-cols-12">
          <nav aria-label="En esta página" className="lg:col-span-3">
            <div className="lg:sticky lg:top-10">
              <p className="text-[length:var(--t-chico)] font-bold tracking-wide uppercase">
                En esta página
              </p>
              <ol className="mt-4 space-y-2 text-[length:var(--t-chico)]">
                {apartados.map(({ id, titulo: tituloApartado }) => (
                  <li key={id}>
                    <a href={`#${id}`} className={claseEnlace}>
                      {tituloApartado}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="max-w-[68ch] lg:col-span-8 lg:col-start-5">
            {apartados.map(({ id, titulo: tituloApartado, contenido }, i) => (
              <section
                key={id}
                id={id}
                aria-labelledby={`titulo-${id}`}
                className={`scroll-mt-10 ${i > 0 ? "mt-16 border-t border-tinta/15 pt-16" : ""}`}
              >
                <h2
                  id={`titulo-${id}`}
                  data-entra="0"
                  className="text-[length:var(--t-titulo)] leading-none font-extrabold tracking-[-0.02em]"
                >
                  {tituloApartado}
                </h2>
                <div data-entra="1" className="mt-6 space-y-4 [&>p+*]:mt-4">
                  {contenido}
                </div>
              </section>
            ))}
          </article>
        </div>
      </main>

      <footer className="bg-tinta px-[var(--margen)] py-10 text-crema">
        <div className="flex flex-wrap items-center justify-between gap-6">
          <ul className="flex flex-wrap gap-x-8 gap-y-2 font-semibold">
            <li>
              <Link href="/" className={claseEnlace}>
                Inicio
              </Link>
            </li>
            <li>
              <Link href="/registro" className={claseEnlace}>
                Registrar mi colegio
              </Link>
            </li>
            <li>
              <Link href="/login" className={claseEnlace}>
                Iniciar sesión
              </Link>
            </li>
            <li>
              <Link href="/privacidad" className={claseEnlace}>
                Privacidad
              </Link>
            </li>
            <li>
              <Link href="/terminos" className={claseEnlace}>
                Términos
              </Link>
            </li>
          </ul>
          <p className="text-[length:var(--t-chico)]">© 2026 Convi.</p>
        </div>
      </footer>
      <EntradasAlBajar />
    </div>
  );
}
