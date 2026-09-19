import { useEffect, useRef, useState } from "react";
import { ContentApp } from "../content/ContentApp";
import { LoginFormFixture } from "./fixtures/LoginFormFixture";
import { PricingCardFixture } from "./fixtures/PricingCardFixture";
import { DashboardCardFixture } from "./fixtures/DashboardCardFixture";

/**
 * Dev-only playground: renders a few representative UI fixtures and mounts
 * the real content-script React tree (ContentApp) alongside them, so the
 * selection engine + extraction pipeline + formatter can be iterated on
 * with HMR instead of reloading the unpacked extension every time.
 */
export function PlaygroundApp() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [host, setHost] = useState<HTMLDivElement | null>(null);

  useEffect(() => {
    setHost(hostRef.current);
  }, []);

  return (
    <div className="mx-auto flex max-w-4xl flex-col gap-10 px-6 py-12">
      <header>
        <h1 className="text-2xl font-semibold text-[#08060d]">ContextSnap Playground</h1>
        <p className="mt-1 text-sm text-[#6b6375]">
          Click "Select (dev)" in the bottom-right corner, then hover and click any section below to
          try the real selection + extraction pipeline. This page is dev-only and is not part of the
          built extension.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <LoginFormFixture />
        <PricingCardFixture />
        <DashboardCardFixture />
      </div>

      <div ref={hostRef} />
      {host && <ContentApp shadowHost={host} />}
    </div>
  );
}
