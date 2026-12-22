import { useEffect, useId, useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import { getAgentRegistrationOffers, PLATFORMS, type Product } from "@/data/products";

export function AgentRegistration({ product }: { product?: Product }) {
  const offers = getAgentRegistrationOffers(product);
  const headingId = useId();
  const [copied, setCopied] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(null), 2400);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyCode(code: string) {
    setError("");
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const field = document.createElement("textarea");
      field.value = code;
      field.style.position = "fixed";
      field.style.opacity = "0";
      field.setAttribute("readonly", "");
      document.body.appendChild(field);
      field.select();
      let success = false;
      try {
        success = document.execCommand("copy");
      } catch {
        success = false;
      } finally {
        field.remove();
      }
      if (!success) {
        setError(`No se pudo copiar. Selecciona el código ${code} y cópialo manualmente.`);
        return;
      }
    }
    setCopied(code);
  }

  if (offers.length === 0) return null;

  return (
    <section aria-labelledby={headingId} className={product ? "mt-2" : "my-12"}>
      <div className="mb-5 flex items-start gap-3">
        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent text-accent-foreground">
          <Gift className="size-5" aria-hidden />
        </span>
        <div className="min-w-0">
          <p className="eyebrow mb-1">Ventajas de bienvenida</p>
          <h2 id={headingId} className={product ? "text-lg font-bold" : "text-xl font-bold sm:text-2xl"}>
            {product ? "Códigos de registro" : "Regístrate en los agentes chinos"}
          </h2>
          <p className="mt-1 text-sm text-muted-foreground">Copia el código y úsalo al crear tu cuenta en el agente.</p>
        </div>
      </div>

      <ul className={product ? "grid gap-3" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
        {offers.map((offer) => (
          <li key={offer.platform} className="flex min-w-0 flex-col rounded-2xl border bg-card p-4 shadow-card">
            <p className="mb-3 text-sm font-bold text-primary">{PLATFORMS[offer.platform].name}</p>
            <p className="font-display text-xl font-bold leading-tight">{offer.benefit}</p>
            <p className="mt-2 mb-4 text-sm text-muted-foreground">{offer.detail}</p>
            <div className="mt-auto border-t border-dashed pt-3">
              <p className="mb-2 text-xs text-muted-foreground">Código de invitación</p>
              <button
                type="button"
                disabled={!ready}
                onClick={() => copyCode(offer.code)}
                aria-label={`Copiar código ${offer.code} de ${PLATFORMS[offer.platform].name}`}
                className="grid min-h-11 w-full grid-cols-[minmax(0,1fr)_auto] items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-secondary-foreground transition-colors hover:bg-accent focus-visible:outline-3 focus-visible:outline-ring"
              >
                <span className="text-left font-mono text-base font-bold tracking-wider">{offer.code}</span>
                {copied === offer.code ? <Check className="size-4 text-primary" aria-hidden /> : <Copy className="size-4" aria-hidden />}
              </button>
            </div>
          </li>
        ))}
      </ul>
      <p aria-live="polite" className="mt-2 text-sm text-muted-foreground">
        {error || (copied ? `Código ${copied} copiado` : "")}
      </p>
      <p className="mt-3 text-xs text-muted-foreground">Ofertas de registro sujetas a las condiciones y disponibilidad de cada agente. Comprueba los detalles en la plataforma.</p>
    </section>
  );
}