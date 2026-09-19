import { createRoot } from "react-dom/client";
import { createElement } from "react";
import { ContentApp } from "./ContentApp";
import { CONTEXTSNAP_HOST_ID } from "../shared/constants";
import contentStyles from "./content.css?inline";

declare global {
  interface Window {
    __CONTEXT_SNAP__?: boolean;
  }
}

function mount(): void {
  if (window.__CONTEXT_SNAP__) return; // idempotent: avoid double injection on SPA re-triggers
  window.__CONTEXT_SNAP__ = true;

  const host = document.createElement("div");
  host.id = CONTEXTSNAP_HOST_ID;
  host.style.position = "fixed";
  host.style.top = "0";
  host.style.left = "0";
  host.style.width = "0";
  host.style.height = "0";
  document.documentElement.appendChild(host);

  const shadowRoot = host.attachShadow({ mode: "open" });
  const style = document.createElement("style");
  style.textContent = contentStyles;
  shadowRoot.appendChild(style);

  const container = document.createElement("div");
  shadowRoot.appendChild(container);

  const root = createRoot(container);
  root.render(createElement(ContentApp, { shadowHost: host }));
}

mount();
