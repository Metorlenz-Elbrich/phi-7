"use client";

import Image from "next/image";
import { footer, brand } from "@/lib/content";

export function Footer() {
  return (
    <footer className="border-t border-line bg-surface/40">
      <div className="container-pro py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image
              src="/phibrain-logo.png"
              alt="PhiBrain"
              width={150}
              height={46}
              className="h-10 w-auto object-contain"
            />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              {footer.blurb}
            </p>
          </div>

          {footer.columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-muted">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      className="text-sm text-ink/80 transition-colors hover:text-cyan"
                    >
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {brand.name}. Crafting since{" "}
            {brand.founded}.
          </p>
          <p>
            {brand.phones.join(" · ")}
          </p>
        </div>
      </div>
    </footer>
  );
}
