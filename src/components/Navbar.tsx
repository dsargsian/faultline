"use client";

import React, { useState } from "react";
import { Check, Copy, ExternalLink, Menu, X } from "lucide-react";
import { PROTOCOL_CONFIG } from "@/config/protocol";
import { FaultLogo } from "./FaultLogo";

const NAV_LINKS = [
  { label: "Live Fault", href: "#fault-map" },
  { label: "Simulator", href: "#simulator" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Bedrock", href: "#bedrock" },
  { label: "Safety", href: "#safety" },
];

export function Navbar() {
  const [copied, setCopied] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROTOCOL_CONFIG.contractAddress);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[#1F2632]/90 bg-[#07080A]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand */}
        <a
          href="#fault-map"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <FaultLogo className="h-7 w-7 transition-transform duration-200 group-hover:scale-105" />
          <div className="flex items-baseline gap-2">
            <span className="font-display text-lg font-bold tracking-[0.12em] text-[#F3F6FA]">
              {PROTOCOL_CONFIG.name}
            </span>
            <span className="hidden font-mono text-[11px] font-medium text-[#E2FF32] sm:inline">
              {PROTOCOL_CONFIG.ticker}
            </span>
          </div>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-5 lg:flex xl:gap-6">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap font-mono text-xs uppercase tracking-[0.08em] text-[#8592A6] transition-colors hover:text-[#F3F6FA]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-2.5 lg:flex">
          {PROTOCOL_CONFIG.contractAddress ? (
            <button
              type="button"
              onClick={handleCopy}
              className="flex shrink-0 items-center gap-2 whitespace-nowrap rounded border border-[#1F2632] bg-[#0E1116] px-2.5 py-1.5 font-mono text-xs text-[#C6D0DF] transition-colors hover:border-[#344055] hover:text-white cursor-pointer"
              title="Copy Contract Address"
            >
              <span className="text-[#6F7C91]">CA</span>
              <span>{PROTOCOL_CONFIG.contractDisplayShort}</span>
              {copied ? (
                <span className="inline-flex items-center gap-1 text-[#38F2D1]">
                  <Check className="h-3.5 w-3.5" />
                  Copied
                </span>
              ) : (
                <Copy className="h-3.5 w-3.5 text-[#8592A6]" />
              )}
            </button>
          ) : null}

          <a
            href={PROTOCOL_CONFIG.links.buyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded bg-[#E2FF32] px-3.5 py-1.5 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#07080A] transition-all hover:bg-[#ecff66] hover:shadow-[0_0_20px_rgba(226,255,50,0.35)]"
          >
            Buy {PROTOCOL_CONFIG.ticker}
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>

        {/* Mobile / Tablet menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded border border-[#1F2632] bg-[#0E1116] p-2 text-[#C6D0DF] lg:hidden cursor-pointer"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#1F2632] bg-[#0A0C10] px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="font-mono text-xs uppercase tracking-[0.08em] text-[#C6D0DF] py-1"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 border-t border-[#1F2632] pt-3">
              {PROTOCOL_CONFIG.contractAddress ? (
                <button
                  type="button"
                  onClick={handleCopy}
                  className="flex items-center justify-between rounded border border-[#1F2632] bg-[#0E1116] px-3 py-2 font-mono text-xs text-[#C6D0DF]"
                >
                  <span>CA {PROTOCOL_CONFIG.contractDisplayShort}</span>
                  <span className="text-[#E2FF32]">
                    {copied ? "Copied" : "Copy"}
                  </span>
                </button>
              ) : null}
              <a
                href={PROTOCOL_CONFIG.links.buyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 rounded bg-[#E2FF32] px-3.5 py-2 font-mono text-xs font-semibold uppercase tracking-[0.06em] text-[#07080A]"
              >
                Buy {PROTOCOL_CONFIG.ticker}
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
