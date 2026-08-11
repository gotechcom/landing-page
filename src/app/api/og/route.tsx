import { ImageResponse } from "next/og";

export const runtime = "edge";

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "linear-gradient(135deg, #0066FF 0%, #00C2FF 100%)",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px",
        }}
      >
        <div
          style={{
            background: "white",
            borderRadius: "20px",
            padding: "40px 60px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              fontSize: 48,
              fontWeight: "bold",
              color: "#0066FF",
              marginBottom: 16,
            }}
          >
            GoTechCom
          </div>
          <div
            style={{
              fontSize: 24,
              color: "#333",
              textAlign: "center",
              maxWidth: 600,
            }}
          >
            Giải pháp công nghệ toàn diện cho doanh nghiệp
          </div>
          <div
            style={{
              fontSize: 18,
              color: "#666",
              marginTop: 16,
            }}
          >
            gotechcom.com
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
