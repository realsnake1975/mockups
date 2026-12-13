import React from "react";
import {
  AbsoluteFill,
  Composition,
  Sequence,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { loadFont as loadNoto } from "@remotion/google-fonts/NotoSansKR";
import { loadFont as loadHan } from "@remotion/google-fonts/BlackHanSans";

const noto = loadNoto("normal", { weights: ["400", "700"] }).fontFamily;
const han = loadHan().fontFamily;

const C = {
  bg: "#F5F7FA",
  navy: "#0E1A2B",
  navyText: "#F2F5FB",
  surface2: "#ECF0F5",
  muted: "#5D646E",
  red: "#FA4253",
  up: "#D41C3A",
  down: "#1B55D6",
  warnBg: "#FFF4D6",
  warn: "#9A6700",
  dangerBg: "#FFE6E6",
  danger: "#B9082D",
  border: "#DCE2EA",
};

type Item =
  | { kind: "me"; text: string; at: number }
  | { kind: "call"; text: string; at: number }
  | { kind: "ai"; text: string; at: number; rows?: [string, string, string?][]; badge?: "dry" | "live" };

const Pop: React.FC<{ at: number; children: React.ReactNode; align: "flex-start" | "flex-end" }> = ({ at, children, align }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame: frame - at, fps, config: { damping: 200 } });
  if (frame < at) return null;
  return (
    <div style={{ alignSelf: align, opacity: s, transform: `translateY(${(1 - s) * 30}px)`, maxWidth: "86%" }}>
      {children}
    </div>
  );
};

const Typed: React.FC<{ text: string; at: number }> = ({ text, at }) => {
  const frame = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((frame - at) * 1.2)));
  return <>{text.slice(0, n)}</>;
};

const Badge: React.FC<{ type: "dry" | "live" }> = ({ type }) => (
  <span
    style={{
      fontSize: 30,
      fontWeight: 700,
      padding: "2px 14px",
      borderRadius: 8,
      background: type === "dry" ? C.warnBg : C.dangerBg,
      color: type === "dry" ? C.warn : C.danger,
    }}
  >
    {type === "dry" ? "모의" : "실전"}
  </span>
);

const Chat: React.FC<{ title: string; items: Item[] }> = ({ title, items }) => {
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: noto, padding: "70px 80px 60px" }}>
      <div style={{ fontFamily: han, fontSize: 52, color: C.navy, marginBottom: 28 }}>{title}</div>
      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {items.map((it, i) => {
          if (it.kind === "me")
            return (
              <Pop key={i} at={it.at} align="flex-end">
                <div style={{ background: C.navy, color: C.navyText, fontSize: 40, lineHeight: 1.4, padding: "16px 26px", borderRadius: 30, borderBottomRightRadius: 8 }}>
                  <Typed text={it.text} at={it.at} />
                </div>
              </Pop>
            );
          if (it.kind === "call")
            return (
              <Pop key={i} at={it.at} align="flex-start">
                <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 32, color: C.muted }}>
                  <span style={{ width: 16, height: 16, borderRadius: 4, background: C.red }} />
                  {it.text}
                </div>
              </Pop>
            );
          return (
            <Pop key={i} at={it.at} align="flex-start">
              <div style={{ background: C.surface2, color: C.navy, fontSize: 38, lineHeight: 1.45, padding: "16px 26px", borderRadius: 30, borderBottomLeftRadius: 8 }}>
                {it.text}
                {it.rows ? (
                  <div style={{ background: "#FBFCFE", border: `2px solid ${C.border}`, borderRadius: 20, padding: "10px 22px", marginTop: 12, fontSize: 34 }}>
                    {it.rows.map(([k, v, tone], j) => (
                      <div key={j} style={{ display: "flex", justifyContent: "space-between", gap: 40, padding: "4px 0" }}>
                        <span style={{ color: C.muted }}>{k}</span>
                        <span style={{ fontWeight: 700, color: tone === "up" ? C.up : tone === "down" ? C.down : C.navy }}>{v}</span>
                      </div>
                    ))}
                    {it.badge ? (
                      <div style={{ display: "flex", justifyContent: "space-between", padding: "4px 0" }}>
                        <span style={{ color: C.muted }}>이 종목 모드</span>
                        <Badge type={it.badge} />
                      </div>
                    ) : null}
                  </div>
                ) : null}
              </div>
            </Pop>
          );
        })}
      </div>
      <div style={{ position: "absolute", right: 80, top: 88, fontSize: 26, color: C.muted }}>대화 속 숫자는 예시예요</div>
    </AbsoluteFill>
  );
};

const Logo: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 512 512" width={size} height={size} style={{ borderRadius: size * 0.14 }}>
    <rect width="512" height="512" fill={C.navy} />
    <g transform="translate(-14 4)">
      <path d="M165 130V382" stroke="#F1F5FB" strokeWidth="54" strokeLinecap="round" />
      <path d="M350 135C300 170 240 210 215 250C240 290 300 330 365 378" fill="none" stroke="#FF4757" strokeWidth="46" strokeLinecap="round" />
      <path d="M382 112l20-12m-20 12l22 2" stroke="#FF4757" strokeWidth="6" strokeLinecap="round" />
      <ellipse cx="356" cy="130" rx="36" ry="27" fill="#FF4757" transform="rotate(-35 356 130)" />
      <circle cx="350" cy="120" r="6.5" fill={C.navy} />
      <path d="M410 226V346" stroke="#3D7BFF" strokeWidth="6" strokeLinecap="round" />
      <rect x="396" y="248" width="28" height="76" rx="5" fill="#3D7BFF" />
    </g>
  </svg>
);

const EndCard: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const s = spring({ frame, fps, config: { damping: 200 } });
  const line = interpolate(frame, [10, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily: noto, alignItems: "center", justifyContent: "center", gap: 48 }}>
      <div style={{ transform: `scale(${0.8 + s * 0.2})`, opacity: s }}>
        <Logo size={260} />
      </div>
      <div style={{ fontFamily: han, fontSize: 92, color: C.navy, textAlign: "center", lineHeight: 1.15 }}>
        Claude에게 말하면
        <br />내 계좌가 움직여요
      </div>
      <div style={{ height: 12, width: 520 * line, background: C.red, borderRadius: 6 }} />
      <div style={{ fontSize: 40, color: C.muted }}>주문은 언제나 미리보기 뒤 내가 확인해요</div>
    </AbsoluteFill>
  );
};

const scene1: Item[] = [
  { kind: "me", text: "삼성전자 지금 가격에서 3% 빠지면 50만 원어치 사는 규칙 만들어줘", at: 10 },
  { kind: "ai", text: "이렇게 만들까요?", at: 85, rows: [["기준", "지금 가격"], ["매수 조건", "3% 하락", "down"], ["한 번에", "500,000원"]], badge: "dry" },
  { kind: "me", text: "응, 만들어줘", at: 160 },
  { kind: "call", text: "조건 매매 규칙 추가", at: 185 },
  { kind: "ai", text: "추가했어요. 모의 모드라 지금은 기록만 남아요.", at: 200 },
];
const scene2: Item[] = [
  { kind: "me", text: "SK하이닉스 10주 시장가로 사줘", at: 10 },
  { kind: "call", text: "주문 미리보기", at: 50 },
  { kind: "ai", text: "주문 전에 확인해 주세요.", at: 65, rows: [["종류", "시장가 매수 10주"], ["예상 금액", "현재가 × 10주"]], badge: "live" },
  { kind: "me", text: "주문해", at: 150 },
  { kind: "call", text: "주문", at: 172 },
  { kind: "ai", text: "접수됐어요. 체결되면 알림으로 알려드려요.", at: 185 },
];

export const ChatDemo: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence durationInFrames={290}>
      <Chat title="조건 매수 규칙 추가" items={scene1} />
    </Sequence>
    <Sequence from={290} durationInFrames={280}>
      <Chat title="대화로 직접 주문" items={scene2} />
    </Sequence>
    <Sequence from={570} durationInFrames={120}>
      <EndCard />
    </Sequence>
  </AbsoluteFill>
);

export const MyComposition = () => {
  return <Composition id="ChatDemo" component={ChatDemo} durationInFrames={690} fps={30} width={1080} height={1080} />;
};
