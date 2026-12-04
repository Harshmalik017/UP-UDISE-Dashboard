"use client";

import { useState } from "react";
import { Copy } from "lucide-react";
import { ATTRIBUTION, DISCLAIMER } from "@/lib/catalogue";

async function chartImage(card: HTMLElement): Promise<Blob> {
  await document.fonts.ready;
  const { toCanvas } = await import("html-to-image");
  const host = document.createElement("div");
  const clone = card.cloneNode(true) as HTMLElement;
  host.style.cssText =
    "position:fixed;left:-100000px;top:0;pointer-events:none";
  host.setAttribute("aria-hidden", "true");
  clone.style.width = `${card.getBoundingClientRect().width}px`;
  clone
    .querySelectorAll("[data-copy-control]")
    .forEach((node) => node.remove());
  clone.querySelectorAll<HTMLElement>(".chart-scroll").forEach((node) => {
    node.style.maxHeight = "none";
    node.style.overflow = "visible";
  });
  host.appendChild(clone);
  document.body.appendChild(host);
  try {
    const image = await toCanvas(clone, { pixelRatio: 2 });
    const width = image.width / 2;
    const footer = document.createElement("canvas");
    const context = footer.getContext("2d");
    if (!context) throw new Error("Image rendering is unavailable.");
    context.font = "12px sans-serif";
    const lines: string[] = [];
    for (const paragraph of [DISCLAIMER, ATTRIBUTION]) {
      let line = "";
      for (const word of paragraph.split(" ")) {
        const next = line ? `${line} ${word}` : word;
        if (line && context.measureText(next).width > width - 32) {
          lines.push(line);
          line = word;
        } else line = next;
      }
      lines.push(line);
    }
    footer.width = image.width;
    footer.height = image.height + (lines.length * 18 + 24) * 2;
    context.scale(2, 2);
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, footer.height / 2);
    context.drawImage(image, 0, 0, width, image.height / 2);
    context.font = "12px sans-serif";
    context.fillStyle = "#0f1e33";
    lines.forEach((line, index) =>
      context.fillText(line, 16, image.height / 2 + 22 + index * 18),
    );
    return await new Promise<Blob>((resolve, reject) =>
      footer.toBlob(
        (blob) =>
          blob ? resolve(blob) : reject(new Error("PNG creation failed.")),
        "image/png",
      ),
    );
  } finally {
    host.remove();
  }
}

export function CopyChartButton() {
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);

  async function copy(button: HTMLButtonElement) {
    setBusy(true);
    setMessage("");
    setFailed(false);
    try {
      const card = button.closest<HTMLElement>("[data-chart-card]");
      if (!card) throw new Error("Chart card was not found.");
      if (!navigator.clipboard?.write || typeof ClipboardItem === "undefined")
        throw new Error(
          "Image clipboard access is unavailable in this browser.",
        );
      await navigator.clipboard.write([
        new ClipboardItem({ "image/png": chartImage(card) }),
      ]);
      setMessage("Chart copied as an image. Ready to paste.");
    } catch (cause) {
      console.error("Chart image copy failed", cause);
      setFailed(true);
      setMessage(
        "Could not copy the chart image. Allow clipboard access in a supported browser and retry.",
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <span className="chart-copy" data-copy-control>
      <button
        className="control chart-copy-button"
        type="button"
        disabled={busy}
        aria-label={busy ? "Copying chart image" : "Copy chart as image"}
        title="Copy chart as image"
        onClick={(event) => void copy(event.currentTarget)}
      >
        <Copy size={16} aria-hidden="true" />
      </button>
      {message && (
        <span className="chart-copy-status" role={failed ? "alert" : "status"}>
          {message}
        </span>
      )}
    </span>
  );
}
