import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
        }}
      >
        <svg width="124" height="124" viewBox="0 0 64 64">
          <path fill="#ffffff" d="M4 6H53L17 42H4L23 23H4ZM60 58H11L47 22H60L41 41H60Z" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
