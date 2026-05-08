import ImagesToPDF from "@/components/ImagesToPDF";
import { MdImage } from "react-icons/md";

const EMBED_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://miguelacm.es/tools/images-to-pdf";

export default function Home() {
  return (
    <main className="min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-4xl">

        <div className="mb-10 text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-sm text-primary">
            <MdImage className="text-base" />
            Herramienta gratuita · Free tool
          </div>
          <h1 className="mb-4 text-4xl font-bold text-white sm:text-5xl">
            <span className="gradient-text">Imágenes a PDF</span>
            <br />
            <span className="text-2xl font-medium text-text-muted sm:text-3xl">JPG · PNG · WebP · drag & drop</span>
          </h1>
          <p className="mx-auto max-w-2xl text-base text-text-muted">
            Convierte cualquier imagen a PDF con un solo clic.
            Reordena con drag & drop, elige el tamaño de página y los márgenes.
            100% en el navegador — tus imágenes nunca salen de tu dispositivo.
          </p>
        </div>

        <div className="glass rounded-2xl border border-border/20 p-5 sm:p-8">
          <ImagesToPDF />
        </div>

        <div className="mt-12 glass rounded-2xl border border-border/20 p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-bold text-white">
            ¿Cómo convertir imágenes a PDF? / How to use?
          </h2>
          <ol className="space-y-5">
            {[
              {
                n: "1",
                t: "Añade tus imágenes / Add your images",
                d: "Arrastra imágenes JPG, PNG, WebP, GIF o BMP sobre la zona de carga, haz clic para seleccionarlas, o pégalas con Ctrl+V. Puedes añadir tantas como necesites — cada imagen será una página del PDF. / Drag images, click to select, or paste with Ctrl+V. Each image becomes a PDF page.",
              },
              {
                n: "2",
                t: "Ordena las imágenes / Reorder images",
                d: "Arrastra las tarjetas de imagen para cambiar el orden, o usa las flechas arriba/abajo en cada tarjeta. El número en la esquina indica la posición en el PDF final. / Drag image cards to reorder them, or use the up/down arrows. The number shows the position in the final PDF.",
              },
              {
                n: "3",
                t: "Elige las opciones / Choose options",
                d: "Selecciona el modo de ajuste (Ajustar mantiene proporciones, Rellenar cubre toda la página, Original usa el tamaño real), el tamaño de página (A4/Letter/Imagen) y los márgenes. / Choose fit mode, page size and margins.",
              },
              {
                n: "4",
                t: "Genera y descarga / Generate and download",
                d: "Haz clic en 'Generar PDF'. Aparecerá una vista previa integrada del documento. Descarga con el botón 'Descargar PDF'. / Click Generate PDF, preview the result inline, then download it.",
              },
            ].map((s) => (
              <li key={s.n} className="flex gap-4">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-bold text-primary">
                  {s.n}
                </span>
                <div>
                  <h3 className="mb-1 font-semibold text-white">{s.t}</h3>
                  <p className="text-sm leading-relaxed text-text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="mt-8 glass rounded-2xl border border-border/20 p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-bold text-white">
            Preguntas frecuentes / FAQ
          </h2>
          <div className="space-y-6">
            {[
              {
                q: "¿Qué formatos de imagen acepta? / What image formats are supported?",
                a: "Acepta JPG/JPEG, PNG, WebP, GIF y BMP. Puedes mezclar distintos formatos en el mismo PDF. Cada imagen ocupa exactamente una página del documento final. / Supports JPG, PNG, WebP, GIF and BMP. You can mix formats in the same PDF.",
              },
              {
                q: "¿Qué diferencia hay entre los modos Ajustar, Rellenar y Original? / What is the difference between Fit, Fill and Original?",
                a: "'Ajustar' escala la imagen para que quepa completa en la página manteniendo la proporción — ideal para fotos de cualquier orientación. 'Rellenar' la escala para cubrir toda la página, recortando los bordes. 'Original' usa el tamaño real en mm y solo escala si supera los bordes de la página. / Fit keeps full image with proportions, Fill covers the full page, Original uses real dimensions.",
              },
              {
                q: "¿Qué hace la opción Comprimir imágenes? / What does the Compress option do?",
                a: "Cuando hay más de 30 imágenes, la compresión se activa automáticamente para evitar que el navegador se quede sin memoria. Redimensiona a máximo 2000px y convierte a JPEG 85%, reduciendo el tamaño del PDF hasta 10 veces. Puedes activarla o desactivarla manualmente. / Auto-enabled for large sets to reduce memory usage. Resizes to 2000px and converts to JPEG 85%.",
              },
              {
                q: "¿Hay un límite de imágenes? / Is there a limit on images?",
                a: "No hay un límite fijo impuesto por la herramienta. El límite práctico depende de la memoria disponible en el navegador. Para conjuntos grandes activa la compresión para garantizar la generación. / No hard limit. Enable compression for large image sets to avoid memory issues.",
              },
              {
                q: "¿Mis imágenes se envían a algún servidor? / Are images uploaded to any server?",
                a: "No. Todo el procesamiento ocurre en tu navegador usando la API Canvas y la librería jsPDF. Tus imágenes nunca abandonan tu dispositivo y no se envía nada a ningún servidor externo. / No. Everything runs in the browser. Your images never leave your device.",
              },
            ].map((item) => (
              <div key={item.q}>
                <h3 className="mb-2 font-semibold text-white">{item.q}</h3>
                <p className="text-sm leading-relaxed text-text-muted">{item.a}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-8 glass rounded-2xl border border-border/20 p-6 sm:p-8">
          <h2 className="mb-4 text-xl font-bold text-white">
            Incrusta en tu web / Embed on your website
          </h2>
          <p className="mb-4 text-sm text-text-muted">
            Integra este convertidor de imágenes a PDF en cualquier página web con un simple iframe:
          </p>
          <pre className="overflow-x-auto rounded-lg bg-surface/80 p-4 text-xs text-text-muted">
            <code>{`<iframe
  src="${EMBED_URL}"
  width="100%"
  height="700"
  frameborder="0"
  loading="lazy"
  style="border-radius:12px"
  title="Images to PDF — MACM"
></iframe>`}</code>
          </pre>
          <p className="mt-3 text-xs text-text-muted/60">
            Herramienta embebible gracias a <code className="text-primary/80">frame-ancestors *</code>.
            Sin cookies, sin tracking, 100% gratuita.
          </p>
        </div>

      </div>
    </main>
  );
}
