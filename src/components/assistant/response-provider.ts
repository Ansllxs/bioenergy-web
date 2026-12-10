import { parseAssistantActions, type AssistantAction } from "@/components/assistant/actions";
import type { Locale } from "@/i18n/routing";

export type AssistantHistoryItem = {
  role: "user" | "assistant";
  text: string;
};

export type AssistantTurn = {
  text: string;
  actions: AssistantAction[];
};

export class AssistantRequestError extends Error {
  constructor(readonly reason: "rate_limit" | "unavailable" | "invalid") {
    super(reason);
  }
}

export async function respond(
  input: string,
  context: { locale: Locale; history: readonly AssistantHistoryItem[] },
): Promise<AssistantTurn> {
  let response: Response;
  try {
    response = await fetch("/api/assistant", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        locale: context.locale,
        message: input,
        history: context.history.slice(-6),
      }),
    });
  } catch {
    throw new AssistantRequestError("unavailable");
  }

  if (response.status === 429) throw new AssistantRequestError("rate_limit");
  if (response.status === 400 || response.status === 403 || response.status === 413) throw new AssistantRequestError("invalid");
  if (!response.ok) throw new AssistantRequestError("unavailable");

  let payload: unknown;
  try {
    payload = await response.json();
  } catch {
    throw new AssistantRequestError("unavailable");
  }

  if (!payload || typeof payload !== "object" || !("text" in payload) || typeof payload.text !== "string" || !payload.text.trim()) {
    throw new AssistantRequestError("unavailable");
  }

  return {
    text: payload.text,
    actions: parseAssistantActions("actions" in payload ? payload.actions : []),
  };
}
