/**
 * QR code of `SITE.androidAppUrl`, drawn at build time: a 37 x 37 code (error correction L), one
 * path, one unit per module. It holds the link itself, so make it again when that link changes:
 * the README says how.
 */
const MODULES = 37;
/** Blank border a scanner needs around the code, in modules. */
const QUIET = 4;
const PATH = [
  "M0 0h7v1h-7zM9 0h1v1h-1zM16 0h1v1h-1zM18 0h4v1h-4zM23 0h1v1h-1zM25 0h1v1h-1zM30 0h7v1h",
  "-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h2v1h-2zM11 1h2v1h-2zM14 1h3v1h-3zM18 1h1v1h-1zM21 1h1v",
  "1h-1zM25 1h4v1h-4zM30 1h1v1h-1zM36 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h3",
  "v1h-3zM16 2h1v1h-1zM20 2h4v1h-4zM26 2h1v1h-1zM30 2h1v1h-1zM32 2h3v1h-3zM36 2h1v1h-1zM0",
  " 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h2v1h-2zM11 3h4v1h-4zM17 3h1v1h-1zM19 3h1v1h-1zM",
  "22 3h2v1h-2zM25 3h4v1h-4zM30 3h1v1h-1zM32 3h3v1h-3zM36 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-",
  "3zM6 4h1v1h-1zM10 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM19 4h2v1h-2zM26 4h1",
  "v1h-1zM28 4h1v1h-1zM30 4h1v1h-1zM32 4h3v1h-3zM36 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5",
  "h1v1h-1zM10 5h1v1h-1zM14 5h2v1h-2zM20 5h1v1h-1zM22 5h1v1h-1zM24 5h1v1h-1zM27 5h1v1h-1z",
  "M30 5h1v1h-1zM36 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h",
  "-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h1v1h-1zM28 6",
  "h1v1h-1zM30 6h7v1h-7zM11 7h2v1h-2zM14 7h1v1h-1zM18 7h4v1h-4zM23 7h2v1h-2zM27 7h2v1h-2z",
  "M0 8h5v1h-5zM6 8h12v1h-12zM19 8h1v1h-1zM22 8h1v1h-1zM25 8h5v1h-5zM31 8h1v1h-1zM33 8h1v",
  "1h-1zM35 8h1v1h-1zM0 9h1v1h-1zM7 9h1v1h-1zM11 9h1v1h-1zM16 9h1v1h-1zM18 9h2v1h-2zM21 9",
  "h1v1h-1zM23 9h1v1h-1zM26 9h1v1h-1zM28 9h1v1h-1zM33 9h3v1h-3zM5 10h2v1h-2zM10 10h1v1h-1",
  "zM12 10h2v1h-2zM15 10h1v1h-1zM20 10h3v1h-3zM25 10h1v1h-1zM27 10h3v1h-3zM31 10h1v1h-1zM",
  "33 10h2v1h-2zM36 10h1v1h-1zM0 11h3v1h-3zM4 11h1v1h-1zM7 11h1v1h-1zM10 11h1v1h-1zM12 11",
  "h1v1h-1zM14 11h2v1h-2zM19 11h1v1h-1zM21 11h1v1h-1zM23 11h1v1h-1zM29 11h1v1h-1zM31 11h3",
  "v1h-3zM35 11h1v1h-1zM3 12h1v1h-1zM6 12h1v1h-1zM8 12h1v1h-1zM13 12h5v1h-5zM20 12h1v1h-1",
  "zM22 12h6v1h-6zM29 12h2v1h-2zM32 12h3v1h-3zM36 12h1v1h-1zM0 13h1v1h-1zM3 13h3v1h-3zM8 ",
  "13h1v1h-1zM11 13h1v1h-1zM14 13h1v1h-1zM16 13h1v1h-1zM19 13h5v1h-5zM25 13h1v1h-1zM28 13",
  "h1v1h-1zM31 13h1v1h-1zM34 13h2v1h-2zM0 14h1v1h-1zM2 14h1v1h-1zM4 14h3v1h-3zM8 14h1v1h-",
  "1zM14 14h5v1h-5zM20 14h1v1h-1zM25 14h4v1h-4zM31 14h2v1h-2zM34 14h3v1h-3zM0 15h1v1h-1zM",
  "5 15h1v1h-1zM7 15h1v1h-1zM10 15h1v1h-1zM12 15h1v1h-1zM16 15h1v1h-1zM20 15h2v1h-2zM23 1",
  "5h1v1h-1zM26 15h4v1h-4zM31 15h3v1h-3zM36 15h1v1h-1zM1 16h4v1h-4zM6 16h1v1h-1zM8 16h1v1",
  "h-1zM12 16h3v1h-3zM17 16h1v1h-1zM22 16h6v1h-6zM29 16h2v1h-2zM32 16h3v1h-3zM36 16h1v1h-",
  "1zM0 17h1v1h-1zM3 17h3v1h-3zM7 17h2v1h-2zM10 17h2v1h-2zM13 17h1v1h-1zM19 17h2v1h-2zM23",
  " 17h1v1h-1zM28 17h2v1h-2zM31 17h1v1h-1zM34 17h2v1h-2zM1 18h3v1h-3zM6 18h1v1h-1zM12 18h",
  "1v1h-1zM15 18h1v1h-1zM20 18h1v1h-1zM22 18h1v1h-1zM24 18h1v1h-1zM26 18h2v1h-2zM30 18h3v",
  "1h-3zM34 18h3v1h-3zM1 19h1v1h-1zM3 19h1v1h-1zM8 19h1v1h-1zM10 19h2v1h-2zM14 19h3v1h-3z",
  "M18 19h2v1h-2zM21 19h2v1h-2zM29 19h1v1h-1zM36 19h1v1h-1zM1 20h1v1h-1zM3 20h1v1h-1zM6 2",
  "0h2v1h-2zM9 20h1v1h-1zM11 20h5v1h-5zM17 20h2v1h-2zM20 20h1v1h-1zM22 20h5v1h-5zM29 20h2",
  "v1h-2zM32 20h5v1h-5zM0 21h1v1h-1zM3 21h2v1h-2zM8 21h2v1h-2zM11 21h3v1h-3zM16 21h5v1h-5",
  "zM23 21h1v1h-1zM26 21h1v1h-1zM28 21h1v1h-1zM31 21h1v1h-1zM35 21h1v1h-1zM0 22h3v1h-3zM6",
  " 22h4v1h-4zM12 22h6v1h-6zM20 22h2v1h-2zM24 22h1v1h-1zM26 22h4v1h-4zM32 22h1v1h-1zM34 2",
  "2h3v1h-3zM0 23h1v1h-1zM4 23h1v1h-1zM8 23h2v1h-2zM11 23h2v1h-2zM14 23h2v1h-2zM21 23h3v1",
  "h-3zM26 23h1v1h-1zM28 23h2v1h-2zM31 23h2v1h-2zM36 23h1v1h-1zM3 24h2v1h-2zM6 24h2v1h-2z",
  "M9 24h1v1h-1zM13 24h3v1h-3zM17 24h1v1h-1zM22 24h1v1h-1zM24 24h3v1h-3zM29 24h2v1h-2zM32",
  " 24h5v1h-5zM0 25h4v1h-4zM7 25h2v1h-2zM10 25h2v1h-2zM13 25h1v1h-1zM16 25h1v1h-1zM18 25h",
  "4v1h-4zM23 25h1v1h-1zM28 25h1v1h-1zM33 25h3v1h-3zM0 26h1v1h-1zM6 26h3v1h-3zM10 26h1v1h",
  "-1zM13 26h4v1h-4zM20 26h3v1h-3zM25 26h1v1h-1zM27 26h1v1h-1zM29 26h1v1h-1zM32 26h1v1h-1",
  "zM35 26h2v1h-2zM0 27h1v1h-1zM2 27h1v1h-1zM8 27h1v1h-1zM10 27h2v1h-2zM16 27h1v1h-1zM18 ",
  "27h1v1h-1zM20 27h2v1h-2zM23 27h1v1h-1zM26 27h1v1h-1zM36 27h1v1h-1zM0 28h1v1h-1zM2 28h6",
  "v1h-6zM9 28h1v1h-1zM11 28h3v1h-3zM17 28h1v1h-1zM23 28h1v1h-1zM25 28h8v1h-8zM34 28h1v1h",
  "-1zM8 29h2v1h-2zM11 29h1v1h-1zM13 29h1v1h-1zM16 29h5v1h-5zM26 29h1v1h-1zM28 29h1v1h-1z",
  "M32 29h1v1h-1zM0 30h7v1h-7zM8 30h3v1h-3zM14 30h2v1h-2zM17 30h1v1h-1zM22 30h1v1h-1zM24 ",
  "30h1v1h-1zM26 30h1v1h-1zM28 30h1v1h-1zM30 30h1v1h-1zM32 30h2v1h-2zM35 30h2v1h-2zM0 31h",
  "1v1h-1zM6 31h1v1h-1zM10 31h2v1h-2zM14 31h3v1h-3zM20 31h4v1h-4zM28 31h1v1h-1zM32 31h1v1",
  "h-1zM35 31h1v1h-1zM0 32h1v1h-1zM2 32h3v1h-3zM6 32h1v1h-1zM8 32h2v1h-2zM11 32h4v1h-4zM1",
  "7 32h1v1h-1zM19 32h1v1h-1zM22 32h15v1h-15zM0 33h1v1h-1zM2 33h3v1h-3zM6 33h1v1h-1zM8 33",
  "h4v1h-4zM16 33h1v1h-1zM19 33h5v1h-5zM25 33h1v1h-1zM27 33h1v1h-1zM29 33h2v1h-2zM32 33h3",
  "v1h-3zM0 34h1v1h-1zM2 34h3v1h-3zM6 34h1v1h-1zM8 34h3v1h-3zM12 34h4v1h-4zM17 34h1v1h-1z",
  "M20 34h1v1h-1zM27 34h1v1h-1zM31 34h1v1h-1zM33 34h1v1h-1zM35 34h2v1h-2zM0 35h1v1h-1zM6 ",
  "35h1v1h-1zM8 35h1v1h-1zM10 35h1v1h-1zM16 35h1v1h-1zM20 35h2v1h-2zM23 35h1v1h-1zM26 35h",
  "1v1h-1zM29 35h3v1h-3zM36 35h1v1h-1zM0 36h7v1h-7zM8 36h2v1h-2zM11 36h4v1h-4zM17 36h1v1h",
  "-1zM22 36h5v1h-5zM29 36h1v1h-1zM31 36h1v1h-1zM34 36h3v1h-3z",
].join("");

export function AppQr({ label }: { label: string }) {
  const size = MODULES + QUIET * 2;
  return (
    <svg
      viewBox={`${-QUIET} ${-QUIET} ${size} ${size}`}
      width="156"
      height="156"
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      <rect x={-QUIET} y={-QUIET} width={size} height={size} fill="#ffffff" />
      <path d={PATH} fill="#0b0e12" />
    </svg>
  );
}
