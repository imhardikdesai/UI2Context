import type { UIContext } from "./types";

export type ExtensionMessage =
  | { type: "START_SELECTION" }
  | { type: "STOP_SELECTION" }
  | { type: "SELECTION_COMPLETE"; payload: UIContext }
  | { type: "SELECTION_CANCELLED" }
  | { type: "PING" };

export function isExtensionMessage(value: unknown): value is ExtensionMessage {
  return (
    typeof value === "object" &&
    value !== null &&
    "type" in value &&
    typeof (value as { type: unknown }).type === "string"
  );
}
