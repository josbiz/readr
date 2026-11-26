import { ImageResponse } from "next/og";

const ICONS = {
  "192": { size: 192, maskable: false },
  "512": { size: 512, maskable: false },
  maskable: { size: 512, maskable: true },
} as const;

type IconId = keyof typeof ICONS;

export function generateImageMetadata() {
  return (Object.keys(ICONS) as IconId[]).map((id) => ({
    id,
    contentType: "image/png",
    size: { width: ICONS[id].size, height: ICONS[id].size },
  }));
}

/** App icons, generated at build: a small candil flame on warm paper. */
export default async function Icon({ id }: { id: Promise<string> }) {
  const { size, maskable } = ICONS[(await id) as IconId] ?? ICONS["512"];
  // The flame stays small (45% of the icon height), which also keeps it inside Android's maskable safe zone.
  const height = Math.round(size * 0.45);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#f5ecd7",
          borderRadius: maskable ? 0 : size * 0.22,
        }}
      >
        <svg width={Math.round((height * 52) / 82)} height={height} viewBox="34 16 52 82">
          <path d="M60 16 C78 40 86 56 86 70 C86 86 74 98 60 98 C46 98 34 86 34 70 C34 56 42 40 60 16 Z" fill="#8a5a2b" />
          <path d="M60 50 C68 62 72 70 72 77 C72 85 66 90 60 90 C54 90 48 85 48 77 C48 70 52 62 60 50 Z" fill="#d2a56f" />
        </svg>
      </div>
    ),
    { width: size, height: size },
  );
}
