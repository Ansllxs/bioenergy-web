"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { resolveAction, type AssistantAction } from "@/components/assistant/actions";
import { AssistantRequestError, respond, type AssistantHistoryItem } from "@/components/assistant/response-provider";
import { whatsappHref } from "@/lib/whatsapp";
import { cantonBelongsTo, cantonsByProvince, isProvince, provinces, type Province } from "@/data/costa-rica";
import { Link, usePathname } from "@/i18n/navigation";
import type { Locale } from "@/i18n/routing";

const OPEN_EVENT = "bioenergy-assistant-open";

const propertyIds = ["residential", "commercial", "industrial", "agricultural", "other"] as const;
const billIds = ["under30", "mid", "high", "higher", "top", "unknown"] as const;
const objectiveIds = ["cost", "independence", "backup", "storage", "guidance"] as const;
const methodIds = ["whatsapp", "email"] as const;
const steps = ["property", "location", "bill", "objective", "notes", "method", "details", "summary"] as const;

type PropertyId = (typeof propertyIds)[number];
type BillId = (typeof billIds)[number];
type ObjectiveId = (typeof objectiveIds)[number];
type MethodId = (typeof methodIds)[number];
type StepId = (typeof steps)[number] | "done";
type Mode = "welcome" | "notice" | "chat" | "evaluate";

type EvalAnswers = {
  property?: PropertyId;
  province?: Province;
  canton?: string;
  address?: string;
  bill?: BillId;
  objective?: ObjectiveId;
  notes?: string;
  method?: MethodId;
  name?: string;
  contactValue?: string;
  consent?: boolean;
};

type ChatMessage = {
  id: number;
  role: "user" | "assistant";
  text: string;
  actions?: AssistantAction[];
};

type ChatFailure = "rate_limit" | "unavailable" | "invalid";

function localeOf(value: string): Locale {
  return value === "en" ? "en" : "es";
}

function emailOk(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function phoneOk(value: string) {
  return value.replace(/\D/g, "").length >= 8;
}

function addressOk(value: string) {
  const text = value.trim().replace(/\s+/g, " ");
  return text.length >= 5 && /\p{L}/u.test(text);
}

export function ProjectAssistant({ showLauncher = true }: { showLauncher?: boolean }) {
  const t = useTranslations("assistant");
  const pathname = usePathname() || "/";
  const locale = localeOf(useLocale());
  const dialog = useRef<HTMLDialogElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const launcher = useRef<HTMLButtonElement>(null);
  const closeTimer = useRef(0);
  const requestId = useRef(0);
  const messageId = useRef(0);
  const stepRef = useRef<StepId>("property");
  const titleId = useId();
  const [mode, setMode] = useState<Mode>("welcome");
  const [aiAccepted, setAiAccepted] = useState(false);
  const [noticeChecked, setNoticeChecked] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [draft, setDraft] = useState("");
  const [pending, setPending] = useState(false);
  const [chatError, setChatError] = useState<ChatFailure | null>(null);
  const lastRequest = useRef<{ message: string; history: AssistantHistoryItem[] } | null>(null);
  const sending = useRef(false);
  const [step, setStep] = useState<StepId>("property");
  const [answers, setAnswers] = useState<EvalAnswers>({});
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const submissionKey = useRef("");
  const submittingRef = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);

  function reduced() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function focusStart() {
    window.setTimeout(() => {
      dialog.current?.querySelector<HTMLElement>("[data-assistant-focus]")?.focus();
    }, 40);
  }

  function show(next: Mode, fresh = false) {
    if (next === "evaluate" && (fresh || step === "done")) {
      setStep("property");
      setAnswers({});
      setError("");
      submissionKey.current = "";
      submittingRef.current = false;
      setSubmitting(false);
      setHoneypot("");
    }
    setMode(next);
    const node = dialog.current;
    if (!node) return;
    node.dataset.closing = "false";
    if (!node.open) node.showModal();
    focusStart();
  }

  function requestClose() {
    const node = dialog.current;
    if (!node?.open) return;
    window.clearTimeout(closeTimer.current);
    if (reduced()) {
      node.close();
      launcher.current?.focus();
      return;
    }
    node.dataset.closing = "true";
    closeTimer.current = window.setTimeout(() => {
      node.dataset.closing = "false";
      node.close();
      launcher.current?.focus();
    }, 200);
  }

  useEffect(() => {
    stepRef.current = step;
  }, [step]);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ mode?: Mode; fresh?: boolean }>).detail;
      const next: Mode = detail?.mode === "evaluate" ? "evaluate" : "welcome";
      if (next === "evaluate" && (detail?.fresh === true || stepRef.current === "done")) {
        setStep("property");
        setAnswers({});
        setError("");
        submissionKey.current = "";
        submittingRef.current = false;
        setSubmitting(false);
        setHoneypot("");
      }
      setMode(next);
      const node = dialog.current;
      if (!node) return;
      node.dataset.closing = "false";
      window.clearTimeout(closeTimer.current);
      if (!node.open) node.showModal();
      window.setTimeout(() => node.querySelector<HTMLElement>("[data-assistant-focus]")?.focus(), 40);
    };
    document.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      document.removeEventListener(OPEN_EVENT, onOpen);
      window.clearTimeout(closeTimer.current);
    };
  }, []);

  useEffect(() => {
    const node = log.current;
    if (!node || mode !== "chat") return;
    node.scrollTo({ top: node.scrollHeight, behavior: reduced() ? "auto" : "smooth" });
  }, [messages, pending, mode]);

  async function deliver(text: string, history: AssistantHistoryItem[], appendUser: boolean) {
    const clean = text.trim();
    if (!clean || sending.current || !aiAccepted) return;
    sending.current = true;
    const id = ++requestId.current;
    lastRequest.current = { message: clean, history };
    setChatError(null);
    setDraft("");
    if (appendUser) {
      setMessages((current) => {
        const last = current[current.length - 1];
        if (last?.role === "user" && last.text === clean) return current;
        return [...current, { id: ++messageId.current, role: "user", text: clean }];
      });
    }
    setPending(true);
    try {
      const turn = await respond(clean, { locale, history });
      if (requestId.current !== id) return;
      setMessages((current) => [...current, {
        id: ++messageId.current,
        role: "assistant",
        text: turn.text,
        actions: turn.actions,
      }]);
    } catch (error) {
      if (requestId.current !== id) return;
      setChatError(error instanceof AssistantRequestError ? error.reason : "unavailable");
    } finally {
      if (requestId.current === id) {
        sending.current = false;
        setPending(false);
      }
    }
  }

  function openChat() {
    setMode(aiAccepted ? "chat" : "notice");
  }

  function acceptNotice() {
    if (!noticeChecked) return;
    setAiAccepted(true);
    setMode("chat");
  }

  function failureCopy(reason: ChatFailure) {
    if (reason === "rate_limit") return t("rateLimit");
    if (reason === "invalid") return t("invalid");
    return t("unavailable");
  }

  function send(text: string) {
    const history = messages.slice(-6).map((message) => ({ role: message.role, text: message.text }));
    void deliver(text, history, true);
  }

  function retry() {
    const last = lastRequest.current;
    if (!last) return;
    void deliver(last.message, last.history, false);
  }

  function submitChat(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(draft);
  }

  function resetChat() {
    requestId.current += 1;
    lastRequest.current = null;
    setPending(false);
    setChatError(null);
    setDraft("");
    setMessages([]);
  }

  const stepIndex = steps.indexOf(step as (typeof steps)[number]);
  const suggestions = t.raw("suggestions") as string[];

  function setAnswer<K extends keyof EvalAnswers>(key: K, value: EvalAnswers[K]) {
    setAnswers((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function go(next: StepId) {
    setError("");
    setStep(next);
    focusStart();
  }

  function backStep() {
    if (step === "property" || step === "done") {
      setMode("welcome");
      return;
    }
    const index = steps.indexOf(step as (typeof steps)[number]);
    go(steps[Math.max(0, index - 1)]);
  }

  function chooseProperty(id: PropertyId) {
    setAnswer("property", id);
    go("location");
  }

  function chooseProvince(value: string) {
    setAnswers((current) => ({
      ...current,
      province: isProvince(value) ? value : undefined,
      canton: current.province === value ? current.canton : "",
    }));
    setError("");
  }

  function submitLocation(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const address = answers.address?.trim().replace(/\s+/g, " ") ?? "";
    if (!answers.province || !isProvince(answers.province)) {
      setError(t("errors.province"));
      return;
    }
    if (!cantonBelongsTo(answers.province, answers.canton ?? "")) {
      setError(t("errors.canton"));
      return;
    }
    if (!addressOk(address)) {
      setError(t("errors.address"));
      return;
    }
    setAnswers((current) => ({ ...current, address }));
    go("bill");
  }

  function chooseBill(id: BillId) {
    setAnswer("bill", id);
    go("objective");
  }

  function chooseObjective(id: ObjectiveId) {
    setAnswer("objective", id);
    go("notes");
  }

  function submitNotes(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    go("method");
  }

  function chooseMethod(id: MethodId) {
    setAnswer("method", id);
    go("details");
  }

  function submitDetails(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = answers.name?.trim() ?? "";
    const contactValue = answers.contactValue?.trim() ?? "";
    if (name.length < 2) {
      setError(t("errors.name"));
      return;
    }
    if (answers.method === "email" && !emailOk(contactValue)) {
      setError(t("errors.email"));
      return;
    }
    if (answers.method !== "email" && !phoneOk(contactValue)) {
      setError(t("errors.phone"));
      return;
    }
    setAnswers((current) => ({ ...current, name, contactValue }));
    go("summary");
  }

  async function confirmEvaluation() {
    if (submittingRef.current) return;
    if (!answers.consent) {
      setError(t("errors.consent"));
      return;
    }
    const key = submissionKey.current || crypto.randomUUID();
    submissionKey.current = key;
    submittingRef.current = true;
    setSubmitting(true);
    setError("");
    try {
      const response = await fetch("/api/evaluation", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          locale,
          idempotencyKey: key,
          website: honeypotRef.current?.value ?? honeypot,
          name: answers.name ?? "",
          property: answers.property,
          province: answers.province,
          canton: answers.canton ?? "",
          address: answers.address ?? "",
          bill: answers.bill,
          objective: answers.objective,
          notes: answers.notes ?? "",
          method: answers.method,
          contact: answers.contactValue ?? "",
          consent: true,
        }),
      });
      if (response.ok) {
        go("done");
        return;
      }
      const body = await response.json().catch(() => null) as { error?: string } | null;
      setError(response.status === 429 && body?.error === "rate_limit" ? t("evalRate") : t("evalError"));
    } catch {
      setError(t("evalError"));
    } finally {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }

  function renderAction(action: AssistantAction, index: number) {
    const resolved = resolveAction(action, locale);
    if (!resolved) return null;
    const label = resolved.label === "viewProject"
      ? t("actions.viewProject", { name: resolved.type === "internal" ? resolved.name ?? "" : "" })
      : t(`actions.${resolved.label}`);
    const key = action.id === "VIEW_PROJECT" ? `${action.slug}-${index}` : `${action.id}-${index}`;
    if (resolved.type === "internal") {
      return <Link key={key} className="assistant-action" href={resolved.href} onClick={() => dialog.current?.close()}>{label}</Link>;
    }
    if (resolved.type === "external") {
      return <a key={key} className="assistant-action" href={resolved.href} target="_blank" rel="noopener noreferrer">{label}</a>;
    }
    return <button key={key} className="assistant-action" type="button" onClick={() => show("evaluate", true)}>{label}</button>;
  }

  const summaryRows = [
    ["property", answers.property ? t(`property.${answers.property}`) : ""],
    ["location", [answers.province, answers.canton].filter(Boolean).join(", ")],
    ["address", answers.address?.trim() ?? ""],
    ["bill", answers.bill ? t(`bills.${answers.bill}`) : ""],
    ["objective", answers.objective ? t(`objectives.${answers.objective}`) : ""],
    ["notes", answers.notes?.trim() || t("noNotes")],
    ["method", answers.method ? t(`methods.${answers.method}`) : ""],
    ["details", [answers.name, answers.contactValue].filter(Boolean).join(" · ")],
  ] as const;

  return (
    <div className="assistant">
      {showLauncher && pathname !== "/contact" && (
        <button ref={launcher} className="assistant-trigger" type="button" aria-haspopup="dialog" onClick={() => show("welcome")}>
          <Image className="assistant-mark" src="/logos/bioenergy-isotipo.png" alt="" width={50} height={103} /> <span className="assistant-label">{t("launcher")}</span>
        </button>
      )}
      <dialog
        ref={dialog}
        id="project-assistant"
        className="assistant-dialog"
        data-lenis-prevent=""
        aria-labelledby={titleId}
        onCancel={(event) => {
          event.preventDefault();
          requestClose();
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) requestClose();
        }}
      >
        <div className="assistant-heading">
          <span id={titleId}><Image className="assistant-mark" src="/logos/bioenergy-isotipo.png" alt="" width={50} height={103} /> {t("launcher")}</span>
          <div className="assistant-heading-actions">
            {mode !== "welcome" && <button type="button" onClick={() => setMode("welcome")}>{t("menu")}</button>}
            <button type="button" aria-label={t("close")} onClick={requestClose}><X size={20} /></button>
          </div>
        </div>
        {mode === "welcome" && (
          <div className="assistant-body">
            <div className="assistant-welcome assistant-enter">
              <h2 data-assistant-focus tabIndex={-1}>{t("greeting")}</h2>
              <p className="assistant-note">{t("privacy")} <Link href="/privacy" onClick={requestClose}>{t("noticePolicy")}</Link></p>
              <div className="assistant-options">
                <button type="button" onClick={openChat}>{t("ask")}<ArrowRight size={17} /></button>
                <button type="button" onClick={() => show("evaluate")}>{t("evaluate")}<ArrowRight size={17} /></button>
              </div>
            </div>
          </div>
        )}
        {mode === "notice" && (
          <div className="assistant-body">
            <div className="assistant-welcome assistant-enter">
              <h2 data-assistant-focus tabIndex={-1}>{t("noticeTitle")}</h2>
              <ul className="assistant-notice">
                {(t.raw("noticePoints") as string[]).map((point) => <li key={point}>{point}</li>)}
              </ul>
              <p className="assistant-note"><Link href="/privacy" onClick={requestClose}>{t("noticePolicy")}</Link></p>
              <label className="assistant-consent">
                <input type="checkbox" checked={noticeChecked} onChange={(event) => setNoticeChecked(event.target.checked)} />
                <span>{t("noticeAck")}</span>
              </label>
              <button className="button button-accent" type="button" disabled={!noticeChecked} onClick={acceptNotice}>{t("noticeContinue")}<ArrowRight size={17} /></button>
            </div>
          </div>
        )}
        {mode === "chat" && (
          <>
            <div className="assistant-body" ref={log} data-lenis-prevent="" aria-live="polite">
              {messages.length === 0 && (
                <div className="assistant-suggestions">
                  <p>{t("suggestLabel")}</p>
                  <div className="assistant-options">
                    {suggestions.map((question) => (
                      <button key={question} type="button" onClick={() => void send(question)}>{question}</button>
                    ))}
                  </div>
                </div>
              )}
              <div className="assistant-log">
                {messages.map((message) => (
                  <article key={message.id} className="assistant-message" data-role={message.role}>
                    {message.role === "assistant" && <small><Image className="assistant-mark" src="/logos/bioenergy-isotipo.png" alt="" width={50} height={103} />{t("assistantName")}</small>}
                    <p>{message.text}</p>
                    {message.actions && message.actions.length > 0 && (
                      <div className="assistant-actions">{message.actions.map(renderAction)}</div>
                    )}
                  </article>
                ))}
                {pending && (
                  <p className="assistant-typing" role="status">
                    <span />
                    <span />
                    <span />
                    <span className="sr-only">{t("preparing")}</span>
                  </p>
                )}
              </div>
            </div>
            <form className="assistant-composer" onSubmit={submitChat}>
              <label className="sr-only" htmlFor="assistant-draft">{t("messageLabel")}</label>
              <input
                id="assistant-draft"
                value={draft}
                maxLength={1000}
                placeholder={t("placeholder")}
                onChange={(event) => setDraft(event.target.value)}
                disabled={pending}
              />
              <button className="button button-accent" type="submit" disabled={pending || !draft.trim()}>{t("send")}</button>
              {chatError && (
                <div className="assistant-error" role="alert">
                  <p>{failureCopy(chatError)}</p>
                  {chatError !== "invalid" && (
                    <a className="assistant-back" href={whatsappHref(locale)} target="_blank" rel="noopener noreferrer">{t("whatsappAlternative")}</a>
                  )}
                  <button className="assistant-back" type="button" onClick={retry} disabled={pending}>{t("retry")}</button>
                </div>
              )}
              <p className="assistant-note">{t("privacy")} <Link href="/privacy" onClick={requestClose}>{t("noticePolicy")}</Link></p>
              <button className="assistant-back" type="button" onClick={resetChat}>{t("newChat")}</button>
            </form>
          </>
        )}
        {mode === "evaluate" && (
          <div className="assistant-body">
            {step !== "done" && <p className="assistant-note">{t("evaluationDemo")}</p>}
            {step !== "done" && stepIndex >= 0 && (
              <div className="assistant-progress-wrap">
                <p className="eyebrow">{t("step", { current: stepIndex + 1, total: steps.length })}</p>
                <div className="assistant-progress" aria-hidden="true"><span style={{ width: `${((stepIndex + 1) / steps.length) * 100}%` }} /></div>
              </div>
            )}
            <div className="assistant-enter" key={step}>
              {step === "property" && (
                <>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.property")}</h2>
                  <div className="assistant-options">
                    {propertyIds.map((id) => (
                      <button key={id} type="button" onClick={() => chooseProperty(id)}>{t(`property.${id}`)}<ArrowRight size={17} /></button>
                    ))}
                  </div>
                </>
              )}
              {step === "location" && (
                <form onSubmit={submitLocation}>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.location")}</h2>
                  <label htmlFor="eval-province">{t("provinceLabel")}</label>
                  <select id="eval-province" value={answers.province ?? ""} autoComplete="address-level1" aria-required="true" onChange={(event) => chooseProvince(event.target.value)}>
                    <option value="">{t("choose")}</option>
                    {provinces.map((province) => <option key={province} value={province}>{province}</option>)}
                  </select>
                  <label htmlFor="eval-canton">{t("cantonLabel")}</label>
                  <select id="eval-canton" value={answers.canton ?? ""} disabled={!answers.province} autoComplete="address-level2" aria-required="true" onChange={(event) => setAnswer("canton", event.target.value)}>
                    <option value="">{t("choose")}</option>
                    {answers.province ? cantonsByProvince[answers.province].map((canton) => <option key={canton} value={canton}>{canton}</option>) : null}
                  </select>
                  <label htmlFor="eval-address">{t("addressLabel")}</label>
                  <input id="eval-address" value={answers.address ?? ""} maxLength={180} autoComplete="street-address" aria-required="true" aria-describedby="eval-address-help" onChange={(event) => setAnswer("address", event.target.value)} />
                  <p className="assistant-note" id="eval-address-help">{t("addressHelp")}</p>
                  {error && <p className="assistant-error" role="alert">{error}</p>}
                  <button className="button button-accent" type="submit">{t("continue")} <ArrowRight size={17} /></button>
                </form>
              )}
              {step === "bill" && (
                <>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.bill")}</h2>
                  <div className="assistant-options">
                    {billIds.map((id) => (
                      <button key={id} type="button" onClick={() => chooseBill(id)}>{t(`bills.${id}`)}<ArrowRight size={17} /></button>
                    ))}
                  </div>
                </>
              )}
              {step === "objective" && (
                <>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.objective")}</h2>
                  <div className="assistant-options">
                    {objectiveIds.map((id) => (
                      <button key={id} type="button" onClick={() => chooseObjective(id)}>{t(`objectives.${id}`)}<ArrowRight size={17} /></button>
                    ))}
                  </div>
                </>
              )}
              {step === "notes" && (
                <form onSubmit={submitNotes}>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.notes")}</h2>
                  <p>{t("notesDetail")}</p>
                  <label className="sr-only" htmlFor="eval-notes">{t("questions.notes")}</label>
                  <textarea id="eval-notes" value={answers.notes ?? ""} maxLength={500} onChange={(event) => setAnswer("notes", event.target.value)} />
                  <button className="button button-accent" type="submit">{t("continue")} <ArrowRight size={17} /></button>
                </form>
              )}
              {step === "method" && (
                <>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.method")}</h2>
                  <div className="assistant-options">
                    {methodIds.map((id) => (
                      <button key={id} type="button" onClick={() => chooseMethod(id)}>{t(`methods.${id}`)}<ArrowRight size={17} /></button>
                    ))}
                  </div>
                </>
              )}
              {step === "details" && (
                <form onSubmit={submitDetails}>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.details")}</h2>
                  <label htmlFor="eval-name">{t("nameLabel")}</label>
                  <input id="eval-name" value={answers.name ?? ""} maxLength={80} autoComplete="name" onChange={(event) => setAnswer("name", event.target.value)} />
                  <label htmlFor="eval-contact">{answers.method === "email" ? t("emailLabel") : t("phoneLabel")}</label>
                  <input
                    id="eval-contact"
                    value={answers.contactValue ?? ""}
                    maxLength={120}
                    autoComplete={answers.method === "email" ? "email" : "tel"}
                    inputMode={answers.method === "email" ? "email" : "tel"}
                    onChange={(event) => setAnswer("contactValue", event.target.value)}
                  />
                  {error && <p className="assistant-error" role="alert">{error}</p>}
                  <button className="button button-accent" type="submit">{t("continue")} <ArrowRight size={17} /></button>
                </form>
              )}
              {step === "summary" && (
                <div>
                  <h2 data-assistant-focus tabIndex={-1}>{t("questions.summary")}</h2>
                  <p>{t("summaryDetail")}</p>
                  <dl className="assistant-summary">
                    {summaryRows.map(([key, value]) => (
                      <div key={key}>
                        <dt>{t(`summary.${key}`)}</dt>
                        <dd>{value}</dd>
                        <button type="button" onClick={() => go(key === "address" ? "location" : key)} disabled={submitting}>{t("edit")}</button>
                      </div>
                    ))}
                  </dl>
                  <label className="assistant-consent">
                    <input type="checkbox" checked={answers.consent === true} disabled={submitting} onChange={(event) => setAnswer("consent", event.target.checked)} />
                    <span>{t("consent")}</span>
                  </label>
                  <label className="assistant-honeypot" aria-hidden="true">
                    Sitio web
                    <input ref={honeypotRef} name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(event) => setHoneypot(event.target.value)} />
                  </label>
                  {error && <p className="assistant-error" role="alert">{error}</p>}
                  <button className="button button-accent" type="button" onClick={() => void confirmEvaluation()} disabled={submitting} aria-busy={submitting}>{submitting ? t("sending") : t("confirm")}</button>
                </div>
              )}
              {step === "done" && (
                <div>
                  <h2 data-assistant-focus tabIndex={-1}>{t("doneTitle")}</h2>
                  <p>{t("doneBody")}</p>
                  <div className="assistant-options">
                    <button type="button" onClick={() => setMode("welcome")}>{t("menu")}</button>
                    <button type="button" onClick={() => show("evaluate", true)}>{t("newEvaluation")}</button>
                  </div>
                </div>
              )}
              <button className="assistant-back" type="button" onClick={backStep} disabled={submitting}>{t("back")}</button>
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}

export function StartProject({ className, children, onClick }: { className: string; children: ReactNode; onClick?: () => void }) {
  return (
    <button
      type="button"
      className={className}
      aria-haspopup="dialog"
      onClick={() => {
        onClick?.();
        document.dispatchEvent(new CustomEvent(OPEN_EVENT, { detail: { mode: "evaluate", fresh: true } }));
      }}
    >
      {children}
    </button>
  );
}
