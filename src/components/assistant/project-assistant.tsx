"use client";

import { useRef, useState, type FormEvent } from "react";
import { ArrowRight, MessageCircle, Sparkles, X } from "lucide-react";
import { contact } from "@/data/bioenergy";

const questions = [
  { label: "¿En qué tipo de propiedad?", detail: "Elegí la opción que mejor describe el proyecto.", options: ["Casa o finca", "Comercio o industria", "Otra propiedad"] },
  { label: "¿Dónde está el proyecto?", detail: "Indicá la provincia, cantón o localidad.", placeholder: "Ej. San Carlos, Alajuela" },
  { label: "¿Cuál es tu consumo mensual?", detail: "Podés copiar los kWh de tu recibo o escribir «No lo sé».", placeholder: "Ej. 450 kWh" },
  { label: "¿Qué querés resolver?", detail: "Elegí el objetivo principal.", options: ["Reducir el consumo de la red", "Tener respaldo eléctrico", "Operar sin conexión a la red"] },
];

export function ProjectAssistant({ showLauncher = true }: { showLauncher?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [value, setValue] = useState("");
  const question = questions[step];
  const message = [
    "Hola, Bioenergy. Me gustaría evaluar un proyecto solar.",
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
          <Sparkles size={19} /> <span>Asistente Bioenergy</span>
        </button>
      )}
      <dialog ref={dialog} id="project-assistant" className="assistant-dialog" aria-labelledby="assistant-title">
        <div className="assistant-heading">
          <span><Sparkles size={19} /> Asistente Bioenergy</span>
          <button type="button" aria-label="Cerrar asistente" onClick={() => dialog.current?.close()}><X size={21} /></button>
        </div>
        <div className="assistant-content" key={step}>
          {question ? (
            <>
              <p className="eyebrow">Paso {step + 1} de {questions.length}</p>
              <h2 id="assistant-title">{question.label}</h2>
              <p>{question.detail}</p>
              {question.options ? (
                <div className="assistant-options">
                  {question.options.map((answer) => <button type="button" key={answer} onClick={() => next(answer)}>{answer}<ArrowRight size={17} /></button>)}
                </div>
              ) : (
                <form onSubmit={submit}>
                  <label className="sr-only" htmlFor="project-answer">{question.label}</label>
                  <input id="project-answer" placeholder={question.placeholder} value={value} onChange={(event) => setValue(event.target.value)} maxLength={120} required />
                  <button className="button button-accent" type="submit">Continuar <ArrowRight size={17} /></button>
                </form>
              )}
            </>
          ) : (
            <>
              <h2 id="assistant-title">Seguí con el equipo de Bioenergy.</h2>
              <p>Podés enviar tus respuestas por WhatsApp para que el equipo revise tu proyecto.</p>
              <a className="button button-accent" href={`${contact.whatsapp}?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer"><MessageCircle size={18} /> Enviar por WhatsApp</a>
            </>
          )}
          {step > 0 && <button className="assistant-back" type="button" onClick={back}>← Volver</button>}
        </div>
      </dialog>
    </div>
  );
}

export function StartProject({ className, children }: { className: string; children: React.ReactNode }) {
  return <button type="button" className={className} aria-haspopup="dialog" onClick={() => document.querySelector<HTMLDialogElement>("#project-assistant")?.showModal()}>{children}</button>;
}
