import { ImageResponse } from "next/og";

/** Home-screen icon for iPhone/iPad. Same mark as icon.svg. */
export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#070b12" }}>
        <svg width="132" height="132" viewBox="8 8 48 48">
          <path
            d="M14 46V24h5.2v3.3c1.5-2.5 3.8-3.8 6.8-3.8 3.1 0 5.2 1.4 6.3 4.1 1.6-2.7 4-4.1 7.2-4.1 4.9 0 7.5 3 7.5 8.7V46h-5.4V33.2c0-3.4-1.3-5-3.9-5-2.9 0-4.6 2-4.6 5.6V46h-5.4V33.2c0-3.4-1.3-5-3.9-5-2.9 0-4.4 2-4.4 5.6V46z"
            fill="#e9e6df"
          />
          <circle cx="52" cy="43" r="3.4" fill="#8fc1e8" />
        </svg>
      </div>
    ),
    size,
  );
}
