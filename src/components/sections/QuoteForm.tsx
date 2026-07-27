"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import { company } from "@/data/company";
import { featuredProducts } from "@/data/products";
import { serviceCategories } from "@/data/services";
import { structureSlides } from "@/data/structure";

type QuoteData = {
  name: string;
  phone: string;
  product: string;
  quantity: string;
  dimensions: string;
  finish: string;
  desiredDate: string;
  notes: string;
};

const initialData: QuoteData = {
  name: "",
  phone: "",
  product: "",
  quantity: "",
  dimensions: "",
  finish: "",
  desiredDate: "",
  notes: "",
};

const inputClassName =
  "mt-2 min-h-12 w-full rounded-xl border border-[var(--color-line)] bg-[var(--color-surface-muted)] px-4 py-2 text-[var(--color-ink)] outline-none transition-colors placeholder:text-[#707780] focus:border-[var(--color-magenta)] focus:bg-white focus:ring-2 focus:ring-[var(--color-cyan)]";

const productOptions = Array.from(
  new Set([
    ...serviceCategories.map((service) => service.name),
    ...featuredProducts.map((product) => product.name),
    ...company.services,
    ...structureSlides.map((slide) => slide.quoteSelection),
  ]),
);

export function QuoteForm() {
  const [formData, setFormData] = useState<QuoteData>(initialData);
  const [preparedMessage, setPreparedMessage] = useState("");
  const [copyStatus, setCopyStatus] = useState("");

  const emailHref = useMemo(() => {
    const body = preparedMessage || "Olá, gostaria de solicitar um orçamento.";
    return `mailto:${company.email}?subject=${encodeURIComponent("Solicitação de orçamento")}&body=${encodeURIComponent(body)}`;
  }, [preparedMessage]);

  useEffect(() => {
    const storedSelection = window.sessionStorage.getItem("ppc-quote-selection");
    const restoreSelectionTimer = storedSelection
      ? window.setTimeout(() => {
          setFormData((current) => ({ ...current, product: storedSelection }));
        }, 0)
      : undefined;

    function selectQuoteItem(event: Event) {
      const selection = (event as CustomEvent<string>).detail;
      setFormData((current) => ({ ...current, product: selection }));
      window.requestAnimationFrame(() => {
        document.querySelector<HTMLSelectElement>("#quote-product")?.focus();
      });
    }

    window.addEventListener("quote-item-selected", selectQuoteItem);
    return () => {
      if (restoreSelectionTimer !== undefined) {
        window.clearTimeout(restoreSelectionTimer);
      }
      window.removeEventListener("quote-item-selected", selectQuoteItem);
    };
  }, []);

  function updateField(field: keyof QuoteData, value: string) {
    setFormData((current) => ({ ...current, [field]: value }));
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const messageParts = [
      "Olá, PPC Copiadora! Gostaria de solicitar um orçamento.",
      "",
      `Nome: ${formData.name}`,
      `Telefone: ${formData.phone}`,
      `Produto ou serviço: ${formData.product}`,
      `Quantidade: ${formData.quantity}`,
      formData.dimensions ? `Medidas: ${formData.dimensions}` : "",
      formData.finish ? `Acabamento: ${formData.finish}` : "",
      formData.desiredDate ? `Prazo desejado: ${formData.desiredDate}` : "",
      formData.notes ? `Observações: ${formData.notes}` : "",
    ];
    const message = messageParts.filter(Boolean).join("\n");

    setPreparedMessage(message);
    setCopyStatus("Mensagem preparada. Revise e copie o texto abaixo.");
  }

  async function copyMessage() {
    if (!preparedMessage) return;

    try {
      await navigator.clipboard.writeText(preparedMessage);
      setCopyStatus("Mensagem copiada.");
    } catch {
      setCopyStatus("Não foi possível copiar automaticamente. Selecione o texto e copie manualmente.");
    }
  }

  return (
    <div className="grid overflow-hidden rounded-[1.75rem] bg-white shadow-[0_20px_55px_rgba(16,43,80,0.1)] lg:grid-cols-12">
      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 sm:p-9 lg:col-span-7 lg:p-12"
        aria-describedby="quote-form-description"
      >
        <p id="quote-form-description" className="text-sm leading-6 text-[var(--color-muted)]">
          Preencha os dados para organizar seu pedido. Nenhuma informação é enviada automaticamente.
        </p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <label className="text-sm font-bold text-[var(--color-ink)]">
            Nome
            <input
              className={inputClassName}
              name="name"
              autoComplete="name"
              required
              value={formData.name}
              onChange={(event) => updateField("name", event.target.value)}
            />
          </label>
          <label className="text-sm font-bold text-[var(--color-ink)]">
            Telefone
            <input
              className={inputClassName}
              name="phone"
              type="tel"
              autoComplete="tel"
              required
              value={formData.phone}
              onChange={(event) => updateField("phone", event.target.value)}
            />
          </label>
          <label className="text-sm font-bold text-[var(--color-ink)] sm:col-span-2">
            Produto ou serviço
            <select
              id="quote-product"
              className={inputClassName}
              name="product"
              required
              value={formData.product}
              onChange={(event) => updateField("product", event.target.value)}
            >
              <option value="">Selecione uma opção</option>
              {productOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
              <option value="Outro">Outro</option>
            </select>
          </label>
          <label className="text-sm font-bold text-[var(--color-ink)]">
            Quantidade
            <input
              className={inputClassName}
              name="quantity"
              inputMode="numeric"
              required
              value={formData.quantity}
              onChange={(event) => updateField("quantity", event.target.value)}
            />
          </label>
          <label className="text-sm font-bold text-[var(--color-ink)]">
            Medidas
            <input
              className={inputClassName}
              name="dimensions"
              placeholder="Ex.: 10 × 15 cm"
              value={formData.dimensions}
              onChange={(event) => updateField("dimensions", event.target.value)}
            />
          </label>
          <label className="text-sm font-bold text-[var(--color-ink)]">
            Acabamento
            <input
              className={inputClassName}
              name="finish"
              placeholder="Ex.: encadernação, dobra, recorte"
              value={formData.finish}
              onChange={(event) => updateField("finish", event.target.value)}
            />
          </label>
          <label className="text-sm font-bold text-[var(--color-ink)]">
            Prazo desejado
            <input
              className={inputClassName}
              name="desiredDate"
              type="date"
              value={formData.desiredDate}
              onChange={(event) => updateField("desiredDate", event.target.value)}
            />
          </label>
          <label className="text-sm font-bold text-[var(--color-ink)] sm:col-span-2">
            Observações
            <textarea
              className={`${inputClassName} min-h-28 resize-y`}
              name="notes"
              value={formData.notes}
              onChange={(event) => updateField("notes", event.target.value)}
            />
          </label>
        </div>
        <button
          type="submit"
          className="mt-6 min-h-12 w-full rounded-full bg-[var(--color-black)] px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-[var(--color-magenta-dark)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-cyan)] sm:w-auto"
        >
          Preparar mensagem
        </button>
      </form>

      <div className="relative overflow-hidden bg-[#282a2e] p-6 pt-9 text-white sm:p-9 sm:pt-12 lg:col-span-5 lg:p-12">
        <div className="absolute inset-x-0 top-0 grid h-1 grid-cols-3" aria-hidden="true">
          <span className="bg-[var(--color-cyan)]" />
          <span className="bg-[var(--color-magenta)]" />
          <span className="bg-[var(--color-yellow)]" />
        </div>
        <h3 className="text-2xl font-bold tracking-[-0.02em]">Sua mensagem</h3>
        <p className="mt-3 text-sm leading-6 text-[var(--color-on-dark-muted)]">
          Depois de preparar, copie a mensagem ou use um dos canais de atendimento.
        </p>
        <p className="sr-only" aria-live="polite">{copyStatus}</p>
        <textarea
          className="mt-6 min-h-56 w-full resize-y rounded-xl border border-white/15 bg-white/7 p-4 text-sm leading-6 text-white outline-none placeholder:text-[var(--color-on-dark-muted)] focus:border-[var(--color-cyan)] focus:ring-2 focus:ring-[var(--color-magenta)]"
          readOnly
          aria-label="Mensagem preparada para orçamento"
          value={preparedMessage}
          placeholder="A mensagem organizada aparecerá aqui após o preenchimento."
        />
        <div className="mt-5 grid gap-3">
          <button
            type="button"
            onClick={copyMessage}
            disabled={!preparedMessage}
            className="min-h-12 rounded-full border border-white bg-white px-5 py-3 text-sm font-bold text-[var(--color-primary-dark)] transition-colors enabled:hover:bg-[var(--color-accent-soft)] disabled:cursor-not-allowed disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Copiar mensagem
          </button>
          <a
            href={company.phoneHref}
            className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/30 px-5 py-3 text-sm font-bold text-white hover:border-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Ligar para {company.phone}
          </a>
          <a
            href={emailHref}
            className="inline-flex min-h-12 items-center justify-center px-5 py-3 text-center text-sm font-bold text-[var(--color-accent-light)] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
          >
            Enviar por e-mail
          </a>
        </div>
      </div>
    </div>
  );
}
