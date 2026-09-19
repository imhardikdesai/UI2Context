import type { OutputMode, UIContext } from "../shared/types";
import { formatContext } from "./ContextFormatter";

/**
 * Seam between the (local, DOM-based) extraction pipeline and however the
 * structured UIContext eventually becomes text. V1 ships only
 * LocalContextProcessor. A future AIContextProcessor could implement the
 * same interface — sending the UIContext to a remote model instead of
 * formatting it locally — without any change to extraction or the UI layer.
 */
export interface ContextProcessor {
  process(context: UIContext, mode: OutputMode): Promise<string>;
}

export class LocalContextProcessor implements ContextProcessor {
  async process(context: UIContext, mode: OutputMode): Promise<string> {
    return formatContext(context, mode);
  }
}

export const defaultContextProcessor: ContextProcessor = new LocalContextProcessor();
