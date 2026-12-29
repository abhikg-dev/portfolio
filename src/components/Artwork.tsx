interface BarcodeBar {
  x: number;
  width: number;
}

const BARCODE_WEIGHTS = [2, 1, 3, 1, 1, 2, 4, 1, 2, 1, 3, 2];

function buildBarcodeBars(): BarcodeBar[] {
  const bars: BarcodeBar[] = [];
  let x = 0;
  let i = 0;
  while (x < 198) {
    const bar = BARCODE_WEIGHTS[i % 12];
    const gap = BARCODE_WEIGHTS[(i * 5 + 3) % 12] > 2 ? 2 : 1;
    bars.push({ x, width: Math.min(bar, 200 - x) });
    x += bar + gap;
    i += 1;
  }
  return bars;
}

const BARCODE_BARS = buildBarcodeBars();

/** Deterministic SVG barcode with explicit intrinsic dimensions for the PaperBill ledger card. */
export function ReceiptBarcode({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      width="200"
      height="28"
      viewBox="0 0 200 28"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {BARCODE_BARS.map((bar) => (
        <rect
          key={bar.x}
          x={bar.x}
          y={0}
          width={bar.width}
          height={28}
          fill="#14183a"
        />
      ))}
    </svg>
  );
}
