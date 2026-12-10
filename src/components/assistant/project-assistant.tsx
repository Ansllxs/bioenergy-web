"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, MessageCircle, Sparkles, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { contact } from "@/data/bioenergy";

type Question = {
  label: string;
  detail: string;
  options?: string[];
  placeholder?: string;
};

export function ProjectAssistant({ showLauncher = true }: { showLauncher?: boolean }) {
  const t = useTranslations("assistant");
  const questions = t.raw("questions") as Question[];
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [value, setValue] = useState("");
  const question = questions[step];
  const message = [
    t("opener"),
    ...questions.map(({ label }, index) => `${label} ${answers[index] ?? ""}`),
  ].join("\n");

  function start() {
    dialog.current?.showModal();
  }

  function next(answer: string) {
    if (!answer.trim()) return;
    setAnswers((previous) => [...previous.slice(0, step), answer.trim(), ...previous.slice(step + 1)]);
    setValue(answers[step + 1] ?? "");
    setStep(step + 1);
  }

  function back() {
    const previous = step - 1;
    setValue(answers[previous] ?? "");
    setStep(previous);
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    next(value);
  }

  return (
    <div className="assistant">
      {showLauncher && (
        <button className="assistant-trigger" type="button" aria-haspopup="dialog" onClick={start}>
          <Sparkles size={19} /> <span>{t("launcher")}</span>
        </button>
      )}
      <dialog ref={dialog} id="project-assistant" className="assistant-dialog" aria-labelledby="assistant-title">
        <div className="assistant-heading">
          <span><Sparkles size={19} /> {t("launcher")}</span>
          <button type="button" aria-label={t("close")} onClick={() => dialog.current?.close()}><X size={21} /></button>
        </div>
        <div className="assistant-content" key={step}>
          {question ? (
            <>
              <p className="eyebrow">{t("step", { current: step + 1, total: questions.length })}</p>
              <h2 id="assistant-title">{question.label}</h2>
              <p>{question.detail}</p>
              {question.options ? (
                <div className="assistant-options">
                  {question.options.map((answer) => <button type="button" key={answer} onClick={() => next(answer)}>{answer}<ArrowRight size={17} /></button>)}
                </div>
              ) : (
                <form onSubmit={submit}>
                  <label className="sr-only" htmlFor="project-answer">{question.label}</label>
                  <input
                    id="project-answer"
                    placeholder={question.placeholder}
                    value={value}
                    onChange={(event) => {
                      event.target.setCustomValidity("");
                      setValue(event.target.value);
                    }}
                    onInvalid={(event) => event.currentTarget.setCustomValidity(t("required"))}
                    maxLength={120}
                    required
                  />
                  <button className="button button-accent" type="submit">{t("continue")} <ArrowRight size={17} /></button>
                </form>
              )}
            </>
          ) : (
            <>
              <h2 id="assistant-title">{t("doneTitle")}</h2>
              <p>{t("doneBody")}</p>
              <a className="button button-accent" href={`${contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> {t("send")}</a>
            </>
          )}
          {step > 0 && <button className="assistant-back" type="button" onClick={back}>← {t("back")}</button>}
        </div>
      </dialog>
    </div>
  );
}

export function StartProject({ className, children }: { className: string; children: ReactNode }) {
  return <button type="button" className={className} aria-haspopup="dialog" onClick={() => document.querySelector<HTMLDialogElement>("#project-assistant")?.showModal()}>{children}</button>;
}
