import { ImageResponse } from "next/og";

// Brass "G" monogram on the site's dark timber; favicon.ico stays for old browsers.
export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export function Monogram({ px }: { px: number }) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "#17110a",
        color: "#e0b768",
        fontSize: px * 0.62,
        fontWeight: 700,
      }}
    >
      G
    </div>
  );
}

export default function Icon() {
  return new ImageResponse(<Monogram px={size.width} />, size);
}
