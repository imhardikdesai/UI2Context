import { findBestSelectionTarget } from "./ParentSelector";
import { rafThrottle } from "../shared/utils";

export type SelectionState = "idle" | "selecting" | "selected";

export interface SelectionManagerCallbacks {
  onHoverChange: (el: Element | null) => void;
  onSelect: (el: Element) => void;
  onCancel: () => void;
}

/**
 * Owns the raw DOM listeners for hover-highlight + click-to-select. Listeners
 * only exist while `state === "selecting"` and are fully removed the moment
 * selection ends (success or cancel) — no persistent global observers.
 */
export class SelectionManager {
  private state: SelectionState = "idle";
  private hovered: Element | null = null;
  private readonly shadowHost: Element | null;
  private readonly handleMouseMove = rafThrottle((event: MouseEvent) => {
    if (this.state !== "selecting") return;
    const target = this.elementFromEvent(event);
    if (!target || target === this.hovered) return;
    this.hovered = target;
    this.callbacks.onHoverChange(target);
  });
  private readonly handleClick = (event: MouseEvent) => {
    if (this.state !== "selecting") return;
    event.preventDefault();
    event.stopPropagation();
    const target = this.elementFromEvent(event);
    if (!target) return;
    this.select(target);
  };
  private readonly handleKeyDown = (event: KeyboardEvent) => {
    if (this.state !== "selecting") return;
    if (event.key === "Escape") {
      event.preventDefault();
      this.cancel();
    } else if (event.key === "Enter" && this.hovered) {
      event.preventDefault();
      this.select(this.hovered);
    }
  };

  constructor(
    private readonly callbacks: SelectionManagerCallbacks,
    shadowHost?: Element,
  ) {
    this.shadowHost = shadowHost ?? null;
  }

  getState(): SelectionState {
    return this.state;
  }

  start(): void {
    if (this.state === "selecting") return;
    this.state = "selecting";
    this.hovered = null;
    document.addEventListener("mousemove", this.handleMouseMove, true);
    document.addEventListener("click", this.handleClick, true);
    document.addEventListener("keydown", this.handleKeyDown, true);
  }

  cancel(): void {
    if (this.state !== "selecting") return;
    this.teardownListeners();
    this.state = "idle";
    this.hovered = null;
    this.callbacks.onCancel();
  }

  reset(): void {
    this.teardownListeners();
    this.state = "idle";
    this.hovered = null;
  }

  private select(rawTarget: Element): void {
    const target = findBestSelectionTarget(rawTarget);
    this.teardownListeners();
    this.state = "selected";
    this.callbacks.onSelect(target);
  }

  private teardownListeners(): void {
    document.removeEventListener("mousemove", this.handleMouseMove, true);
    document.removeEventListener("click", this.handleClick, true);
    document.removeEventListener("keydown", this.handleKeyDown, true);
  }

  private elementFromEvent(event: MouseEvent): Element | null {
    const path = event.composedPath();
    for (const node of path) {
      if (!(node instanceof Element)) continue;
      if (this.shadowHost && (node === this.shadowHost || this.shadowHost.contains(node))) {
        return null; // ignore our own overlay/panel UI
      }
      return node;
    }
    return event.target instanceof Element ? event.target : null;
  }
}
