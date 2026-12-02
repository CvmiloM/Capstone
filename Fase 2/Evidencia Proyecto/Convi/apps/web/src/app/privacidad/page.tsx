import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import mascota from "@/assets/convi-favicon.png";
import { figtree } from "../fuente-publica";
import { EntradasAlBajar } from "../_landing/entradas";
import "../_landing/landing.css";

export const metadata: Metadata = {
  title: { absolute: "Privacidad · Convi" },
  description:
    "Cómo cuida Convi los datos de cada colegio, de sus estudiantes y de sus familias.",
};

/*
 * Política de privacidad de Convi. Cada afirmación sale de cómo funciona la
 * plataforma hoy: proveedores y regiones según AZURE.md, la IA en el servicio
 * propio apps/ia, los seudónimos de orientacion.ts y los límites de HU-104.
 * Si algo de eso cambia, esta página cambia con su fecha.
 */
const ACTUALIZADA = "1 de diciembre de 2026";

const EN_CORTO = [
  {
    titulo: "Solo para la convivencia de tu colegio",
    texto:
      "Los datos se usan para registrar y seguir la convivencia escolar, nada más.",
    clase: "bg-menta text-tinta",
  },
  {
    titulo: "No se venden",
    texto:
      "Convi no vende ni arrienda datos, no los usa para publicidad y no arma perfiles comerciales.",
    clase: "bg-amarillo text-tinta",
  },
  {
    titulo: "La IA no aprende de ellos",
    texto:
      "Los datos no se usan para entrenar modelos, y la IA corre en un servidor propio del equipo.",
    clase: "bg-niebla text-tinta",
  },
  {
    titulo: "Las personas deciden",
    texto:
      "La IA solo propone: no clasifica, no diagnostica ni predice, y cada decisión la toma el colegio.",
    clase: "bg-pizarra text-crema",
  },
];

const PROVEEDORES = [
  {
    nombre: "Supabase",
    uso: "Base de datos PostgreSQL, inicio de sesión y archivos adjuntos",
    lugar: "Estados Unidos",
  },
  {
    nombre: "Microsoft Azure",
    uso: "Aplicación web, API, colas de trabajo y la copia de respaldo diaria, cifrada y en almacenamiento privado",
    lugar: "Brasil",
  },
  {
    nombre: "Brevo",
    uso: "Envío de los correos que el colegio manda desde Convi",
    lugar: "Unión Europea",
  },
  {
    nombre: "Servidor de IA del equipo",
    uso: "Procesa las consultas de IA con modelos abiertos, sin servicios de IA de terceros",
    lugar: "Chile",
  },
];

const PERFILES = [
  {
    perfil: "Administración",
    ve: "La estructura del colegio, las cuentas y las importaciones de nómina.",
  },
  {
    perfil: "Convivencia",
    ve: "Las situaciones y los casos de todo el colegio.",
  },
  {
    perfil: "Profesor",
    ve: "Registra situaciones de sus cursos y responde las aclaraciones que le piden.",
  },
  {
    perfil: "Apoderado",
    ve: "Solo la información de su pupilo que el colegio autoriza.",
  },
];

type Apartado = { id: string; titulo: string; contenido: ReactNode };

const claseEnlace =
  "underline decoration-transparent underline-offset-4 transition-colors duration-200 hover:decoration-current";

function Lista({ items }: { items: ReactNode[] }) {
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

const APARTADOS: Apartado[] = [
  {
    id: "quienes-somos",
    titulo: "Quiénes somos",
    contenido: (
      <>
        <p>
          Convi es una plataforma web de convivencia escolar en etapa de piloto,
          desarrollada por estudiantes de Ingeniería en Informática de Duoc UC,
          sede San Andrés de Concepción, como su proyecto Capstone.
        </p>
        <p>
          Cada colegio decide qué registra en Convi y es el responsable de los
          datos de su comunidad: Convi los trata por encargo del colegio y solo
          para prestarle el servicio.
        </p>
      </>
    ),
  },
  {
    id: "datos",
    titulo: "Qué datos guarda",
    contenido: (
      <>
        <p>
          Convi guarda lo que el colegio y sus usuarios registran en la
          plataforma:
        </p>
        <Lista
          items={[
            <>
              <strong>Cuentas:</strong> nombre, correo, perfil y la
              configuración del segundo factor.
            </>,
            <>
              <strong>Comunidad escolar:</strong> nombre, RUT, fecha de
              nacimiento, curso y matrícula de los estudiantes, y los datos de
              contacto de apoderados y funcionarios.
            </>,
            <>
              <strong>Convivencia:</strong> situaciones con su fecha, lugar,
              descripción y participantes, casos, protocolos, entrevistas,
              compromisos, seguimientos, comunicaciones con apoderados y los
              archivos que se adjuntan como evidencia.
            </>,
            <>
              <strong>Registro de actividad:</strong> quién hizo cada acción
              relevante y cuándo, para poder reconstruir la historia de un caso.
            </>,
          ]}
        />
        <p>
          Muchos de estos datos son de niños, niñas y adolescentes, y algunos
          describen hechos sensibles, por eso Convi limita quién puede verlos y
          para qué se usan.
        </p>
      </>
    ),
  },
  {
    id: "uso",
    titulo: "Para qué se usan",
    contenido: (
      <>
        <p>
          Los datos se usan solo para la gestión de la convivencia escolar del
          colegio:
        </p>
        <Lista
          items={[
            "Registrar, revisar y decidir sobre las situaciones que ocurren.",
            "Seguir cada caso con sus protocolos, entrevistas, compromisos y seguimientos.",
            "Generar los avisos según las reglas que configura el propio colegio.",
            "Preparar los indicadores y los informes del colegio.",
            "Comunicarse con los apoderados.",
          ]}
        />
        <p className="mt-8 font-semibold">
          Convi no usa los datos para nada más:
        </p>
        <Lista
          items={[
            "No los vende, no los arrienda ni los entrega a terceros con fines comerciales.",
            "No los usa para publicidad ni para armar perfiles comerciales.",
            "No los usa para entrenar ni ajustar modelos de inteligencia artificial.",
            "No los comparte entre colegios.",
          ]}
        />
      </>
    ),
  },
  {
    id: "ia",
    titulo: "Inteligencia artificial",
    contenido: (
      <>
        <p>
          Convi usa IA como apoyo para sintetizar un caso, proponer pasos de un
          protocolo, preparar borradores y consultar el reglamento del colegio
          con sus fuentes.
        </p>
        <Lista
          items={[
            "La IA corre en un servidor propio del equipo de Convi con modelos abiertos, y no se envían datos a servicios de IA de terceros.",
            "Los datos de los colegios nunca se usan para entrenar ni ajustar esos modelos.",
            "Cuando trabaja con un caso, una alerta o un correo, la IA recibe seudónimos como «Estudiante 1» en lugar de nombres, RUT, correos o teléfonos.",
            "La IA solo propone: Convi descarta cualquier texto que clasifique, diagnostique o haga predicciones sobre estudiantes.",
            "Lo que se haga con cada propuesta lo decide siempre una persona del equipo del colegio.",
            "Cada uso de la IA queda registrado con su propósito, su fecha y quién lo pidió.",
          ]}
        />
      </>
    ),
  },
  {
    id: "acceso",
    titulo: "Quién puede verlos",
    contenido: (
      <>
        <p>
          Cada colegio ve solo sus propios datos: la base de datos separa los
          registros de cada establecimiento con seguridad por fila.
        </p>
        <dl className="mt-6 divide-y divide-tinta/15 border-y border-tinta/15">
          {PERFILES.map(({ perfil, ve }) => (
            <div
              key={perfil}
              className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6"
            >
              <dt className="font-bold">{perfil}</dt>
              <dd className="text-pretty">{ve}</dd>
            </div>
          ))}
        </dl>
        <p>
          Administración y Convivencia entran con su contraseña y un código de
          segundo factor.
        </p>
        <p>
          Lo registrado no se reescribe: una corrección se agrega como
          aclaración, con su fecha y su autor.
        </p>
      </>
    ),
  },
  {
    id: "donde",
    titulo: "Dónde se guardan",
    contenido: (
      <>
        <p>
          Convi se apoya en estos proveedores, que tratan los datos solo para
          prestar su servicio:
        </p>
        <table className="mt-6 w-full border-collapse text-left">
          <thead>
            <tr className="border-b-2 border-tinta text-[length:var(--t-chico)]">
              <th scope="col" className="py-3 pr-6 font-bold">
                Proveedor
              </th>
              <th scope="col" className="py-3 pr-6 font-bold">
                Para qué
              </th>
              <th scope="col" className="py-3 font-bold">
                Dónde
              </th>
            </tr>
          </thead>
          <tbody>
            {PROVEEDORES.map(({ nombre, uso, lugar }) => (
              <tr key={nombre} className="border-b border-tinta/15 align-top">
                <th scope="row" className="py-4 pr-6 font-bold">
                  {nombre}
                </th>
                <td className="py-4 pr-6 text-pretty">{uso}</td>
                <td className="py-4 whitespace-nowrap">{lugar}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Como parte de los datos se guarda fuera de Chile, todas las conexiones
          entre la plataforma y sus proveedores van cifradas.
        </p>
      </>
    ),
  },
  {
    id: "plazo",
    titulo: "Cuánto tiempo se guardan",
    contenido: (
      <>
        <p>
          Los datos se conservan mientras el colegio use Convi, porque el
          historial de convivencia de cada estudiante es parte de su expediente.
        </p>
        <p>
          Si el colegio deja de usar Convi, puede pedir una copia de sus datos y
          su eliminación.
        </p>
      </>
    ),
  },
  {
    id: "derechos",
    titulo: "Tus derechos",
    contenido: (
      <>
        <p>
          Las personas cuyos datos están en Convi pueden pedir acceso,
          rectificación, eliminación u oposición a su tratamiento, según la Ley
          N° 19.628 sobre protección de la vida privada y sus modificaciones.
        </p>
        <p>
          Como el colegio es el responsable de los datos, la solicitud se hace
          directamente al colegio, que se coordina con el equipo de Convi para
          responderla.
        </p>
        <p>
          Cuando se trata de un estudiante menor de edad, la solicitud la hace
          su apoderado.
        </p>
      </>
    ),
  },
  {
    id: "cookies",
    titulo: "Cookies",
    contenido: (
      <p>
        Convi usa una sola cookie, necesaria para mantener tu sesión iniciada, y
        no usa cookies de publicidad ni herramientas de analítica.
      </p>
    ),
  },
  {
    id: "seguridad",
    titulo: "Cómo los protegemos",
    contenido: (
      <Lista
        items={[
          "Conexiones cifradas con HTTPS y TLS en todos los tramos.",
          "Segundo factor obligatorio para Administración y Convivencia.",
          "Separación de los datos de cada colegio con seguridad por fila.",
          "Registro de quién hizo cada acción relevante y cuándo.",
          "Copia de respaldo diaria cifrada y ensayos de restauración.",
        ]}
      />
    ),
  },
  {
    id: "cambios",
    titulo: "Cambios a esta política",
    contenido: (
      <p>
        Si esta política cambia, publicaremos la nueva versión en esta página
        con su fecha de actualización.
      </p>
    ),
  },
];

export default function PaginaPrivacidad() {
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
              Privacidad
            </h1>
          </div>
          <div className="lg:col-span-5">
            <p
              data-entra="1"
              className="text-[length:var(--t-frase)] leading-snug text-pretty"
            >
              Cómo cuida Convi los datos de cada colegio, de sus estudiantes y
              de sus familias.
            </p>
            <p
              data-entra="2"
              className="mt-4 text-[length:var(--t-chico)] text-crema/75"
            >
              Actualizada el {ACTUALIZADA}.
            </p>
          </div>
        </div>

        <ul
          aria-label="En corto"
          className="mt-[var(--seccion)] grid gap-4 px-[var(--margen)] md:grid-cols-2 xl:grid-cols-4"
        >
          {EN_CORTO.map(({ titulo, texto, clase }, i) => (
            <li
              key={titulo}
              data-entra={String(i)}
              className={`${clase} flex flex-col gap-3 rounded-t-[14px] px-6 pt-6 pb-8`}
            >
              <p className="text-[length:var(--t-frase)] leading-tight font-extrabold text-balance">
                {titulo}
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
                {APARTADOS.map(({ id, titulo }) => (
                  <li key={id}>
                    <a href={`#${id}`} className={claseEnlace}>
                      {titulo}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="max-w-[68ch] lg:col-span-8 lg:col-start-5">
            {APARTADOS.map(({ id, titulo, contenido }, i) => (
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
                  {titulo}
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
          </ul>
          <p className="text-[length:var(--t-chico)]">© 2026 Convi.</p>
        </div>
      </footer>
      <EntradasAlBajar />
    </div>
  );
}
