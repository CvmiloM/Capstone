import type { Metadata } from "next";
import {
  EnlaceTexto,
  Lista,
  PaginaLegal,
  type Apartado,
} from "../_legal/pagina-legal";

export const metadata: Metadata = {
  title: { absolute: "Términos de uso · Convi" },
  description:
    "Las reglas para usar Convi: qué le corresponde al colegio, a cada usuario y a la plataforma.",
};

/*
 * Términos de uso de Convi. Describen la plataforma como funciona hoy: el
 * registro con el primer administrador, las invitaciones por correo, el acceso
 * de apoderados que otorga el colegio, los borradores de IA que una persona
 * revisa y las alertas que no diagnostican ni sancionan.
 */
const EN_CORTO = [
  {
    titulo: "Pruebas con datos sintéticos",
    texto:
      "Convi es un proyecto Capstone de Duoc UC que todavía puede cambiar y mejorar.",
    clase: "bg-menta text-tinta",
  },
  {
    titulo: "El establecimiento decide",
    texto:
      "Cada establecimiento gestiona sus registros de convivencia y autoriza quién accede.",
    clase: "bg-amarillo text-tinta",
  },
  {
    titulo: "Tu cuenta es solo tuya",
    texto:
      "No compartas tu contraseña ni tu código de segundo factor con nadie.",
    clase: "bg-niebla text-tinta",
  },
  {
    titulo: "Convi apoya, no decide",
    texto:
      "Las alertas y la IA ayudan al equipo, pero las decisiones las toma el colegio según su reglamento.",
    clase: "bg-pizarra text-crema",
  },
];

const APARTADOS: Apartado[] = [
  {
    id: "sobre-convi",
    titulo: "Sobre Convi",
    contenido: (
      <>
        <p>
          Convi es una plataforma web para registrar y seguir la convivencia
          escolar, desarrollada por estudiantes de Ingeniería en Informática de
          Duoc UC, sede San Andrés de Concepción, como su proyecto Capstone.
        </p>
        <p>
          Convi se ha probado con datos sintéticos. Si se acuerda un piloto,
          las condiciones para usar datos reales se definirán con el
          establecimiento antes de comenzar.
        </p>
        <p>
          Estos términos regulan el uso de Convi. La{" "}
          <EnlaceTexto href="/privacidad">política de privacidad</EnlaceTexto>{" "}
          explica cómo se tratan los datos personales.
        </p>
      </>
    ),
  },
  {
    id: "cuentas",
    titulo: "Quién puede usarlo",
    contenido: (
      <Lista
        items={[
          "Convi está pensado para colegios de Chile y para las personas que cada colegio autoriza.",
          "El colegio se registra con su primer administrador, que debe contar con la autorización del colegio para hacerlo.",
          "Administración invita por correo a los profesores y al equipo de Convivencia, y cada persona activa su cuenta desde ese enlace.",
          "Los apoderados entran solo cuando el colegio les otorga acceso a la información de su pupilo.",
          "Cada cuenta es personal: la usa solo la persona a la que se le entregó.",
        ]}
      />
    ),
  },
  {
    id: "colegio",
    titulo: "Lo que le corresponde al colegio",
    contenido: (
      <Lista
        items={[
          "Decidir qué se registra en Convi y velar porque la información sea verdadera y pertinente.",
          "Dar cuentas solo a las personas que lo necesitan para su función, y suspenderlas cuando dejan el colegio.",
          "Definir qué información ve cada apoderado y retirar ese acceso cuando corresponda.",
          "Configurar sus categorías, reglas de aviso y protocolos según su propio reglamento interno.",
          "Aplicar su reglamento interno y la normativa educacional vigente en cada decisión que tome.",
        ]}
      />
    ),
  },
  {
    id: "usuarios",
    titulo: "Lo que le corresponde a cada usuario",
    contenido: (
      <Lista
        items={[
          "Cuidar su contraseña y su código de segundo factor, y no compartirlos con nadie.",
          "Registrar los hechos con veracidad y con respeto hacia las personas involucradas.",
          "Usar la información solo para la convivencia escolar y dentro de su función en el colegio.",
          "No copiar, descargar ni difundir datos de estudiantes o familias fuera de lo que su función requiere.",
          "Avisar al colegio si sospecha que alguien entró a su cuenta o vio información que no le correspondía.",
        ]}
      />
    ),
  },
  {
    id: "ia",
    titulo: "Uso de inteligencia artificial",
    contenido: (
      <>
        <p>
          La IA de Convi es una herramienta de apoyo y no reemplaza el criterio
          profesional del equipo de Convivencia:
        </p>
        <Lista
          items={[
            "Sus respuestas son propuestas que una persona debe revisar antes de usarlas.",
            "Un protocolo propuesto por la IA queda como borrador no oficial, y solo se puede publicar con un revisor y un documento de origen.",
            "Un correo preparado con IA queda como borrador hasta que una persona lo revisa y confirma su envío.",
            "La IA no clasifica, no diagnostica ni hace predicciones sobre estudiantes.",
            "Si la IA no está disponible, el resto de Convi sigue funcionando y todo se puede hacer a mano.",
          ]}
        />
      </>
    ),
  },
  {
    id: "alcance",
    titulo: "Lo que Convi no reemplaza",
    contenido: (
      <>
        <p>Convi ordena el registro y el seguimiento, pero no reemplaza:</p>
        <Lista
          items={[
            "El reglamento interno del colegio ni sus protocolos oficiales.",
            "Las decisiones y las medidas que toma el equipo del colegio.",
            "El libro de clases, la toma de asistencia ni el registro de notas.",
            "Las plataformas del Ministerio de Educación, con las que no se conecta de forma automática.",
          ]}
        />
        <p>
          Las alertas solo cuentan registros según las reglas que configura el
          colegio: no diagnostican a un estudiante ni aplican sanciones.
        </p>
      </>
    ),
  },
  {
    id: "registros",
    titulo: "Registros e historial",
    contenido: (
      <>
        <p>
          Lo registrado no se reescribe: si falta un dato o hay que corregir
          algo, se agrega una aclaración con su fecha y su autor.
        </p>
        <p>
          Convi guarda quién hizo cada acción relevante y cuándo, para que el
          colegio pueda reconstruir la historia de cada caso.
        </p>
      </>
    ),
  },
  {
    id: "disponibilidad",
    titulo: "Disponibilidad",
    contenido: (
      <Lista
        items={[
          "Convi puede tener interrupciones, mantenciones o cambios en sus funciones.",
          "La plataforma hace una copia de respaldo diaria de la base de datos y de los archivos.",
          "Convi está pensado para usarse desde el navegador de un computador.",
        ]}
      />
    ),
  },
  {
    id: "datos",
    titulo: "Los datos del colegio",
    contenido: (
      <>
        <p>
          Los datos que registra un colegio son del colegio, y Convi los trata
          solo para prestarle el servicio, como explica la{" "}
          <EnlaceTexto href="/privacidad">política de privacidad</EnlaceTexto>.
        </p>
        <p>
          Si el colegio deja de usar Convi, puede pedir una copia de sus datos y
          su eliminación.
        </p>
      </>
    ),
  },
  {
    id: "suspension",
    titulo: "Suspensión de cuentas",
    contenido: (
      <>
        <p>
          Administración puede suspender en cualquier momento las cuentas de su
          comunidad, y también reactivarlas.
        </p>
        <p>
          El equipo de Convi puede suspender una cuenta si detecta un uso que
          ponga en riesgo los datos de otras personas o el funcionamiento de la
          plataforma, y en ese caso avisa al colegio.
        </p>
      </>
    ),
  },
  {
    id: "responsabilidad",
    titulo: "Responsabilidad",
    contenido: (
      <>
        <p>
          Convi es una herramienta de apoyo: el contenido de los registros y las
          decisiones que se toman con ellos son responsabilidad del colegio.
        </p>
        <p>
          El equipo de Convi presta soporte técnico y gestiona los errores de
          la plataforma. Si detecta una vulneración de seguridad que afecte
          datos tratados por encargo de un establecimiento, avisa al contacto
          designado por ese establecimiento.
        </p>
      </>
    ),
  },
  {
    id: "cambios",
    titulo: "Cambios y ley aplicable",
    contenido: (
      <>
        <p>
          Si estos términos cambian, publicaremos la nueva versión en esta
          página con su fecha de actualización.
        </p>
        <p>Estos términos se rigen por las leyes de la República de Chile.</p>
        <p>
          Las dudas sobre estos términos se canalizan a través del colegio, que
          se coordina con el equipo de Convi.
        </p>
      </>
    ),
  },
];

export default function PaginaTerminos() {
  return (
    <PaginaLegal
      titulo="Términos"
      bajada="Las reglas para usar Convi: qué le corresponde al colegio, a cada usuario y a la plataforma."
      actualizada="2 de diciembre de 2026"
      enCorto={EN_CORTO}
      apartados={APARTADOS}
    />
  );
}
