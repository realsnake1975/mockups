import React from "react";
import { AbsoluteFill, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/google-fonts/IBMPlexSansKR";

const { fontFamily } = loadFont("normal", { weights: ["400", "700"] });

// 사이트 theme.css와 같은 토큰
const C = {
  bg: "#fff8f9", surface: "#faeff0", raised: "#fffcfc", border: "#e9dedf",
  text: "#120b0c", muted: "#5c5354", me: "#2c2425", onMe: "#fff8f9", action: "#cc1c55",
  okBg: "#e3f4ea", ok: "#1f7a52", warnBg: "#fff1d1", warn: "#8a5a00", infoBg: "#e5edff", info: "#2459b8",
};
type Tone = "ok" | "warn" | "info";
type Item =
  | { kind: "me"; text: string; at: number }
  | { kind: "call"; text: string; at: number }
  | { kind: "ai"; text: string; at: number; rows?: [string, string, Tone?][]; after?: string };

const Pop: React.FC<{ at: number; align: "flex-start" | "flex-end"; children: React.ReactNode }> = ({ at, align, children }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  if (f < at) return null;
  const s = spring({ frame: f - at, fps, config: { damping: 200 } });
  return <div style={{ alignSelf: align, opacity: s, transform: `translateY(${(1 - s) * 24}px)`, maxWidth: "88%" }}>{children}</div>;
};
const Typed: React.FC<{ text: string; at: number }> = ({ text, at }) => {
  const f = useCurrentFrame();
  return <>{text.slice(0, Math.max(0, Math.min(text.length, Math.floor((f - at) * 1.3))))}</>;
};
const Badge: React.FC<{ tone: Tone; children: React.ReactNode }> = ({ tone, children }) => {
  const bg = tone === "ok" ? C.okBg : tone === "warn" ? C.warnBg : C.infoBg;
  const fg = tone === "ok" ? C.ok : tone === "warn" ? C.warn : C.info;
  return <span style={{ background: bg, color: fg, borderRadius: 10, padding: "2px 14px", fontWeight: 700 }}>{children}</span>;
};

const Chat: React.FC<{ title: string; items: Item[] }> = ({ title, items }) => (
  <AbsoluteFill style={{ background: C.bg, fontFamily, padding: "64px 72px", color: C.text }}>
    <div style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 34 }}>
      <Img src={staticFile("rs-logo.png")} style={{ width: 56, height: 56, borderRadius: 12 }} />
      <div style={{ fontSize: 46, fontWeight: 700, letterSpacing: -1 }}>{title}</div>
    </div>
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      {items.map((it, i) => {
        if (it.kind === "me") return (
          <Pop key={i} at={it.at} align="flex-end">
            <div style={{ background: C.me, color: C.onMe, fontSize: 36, lineHeight: 1.45, padding: "16px 26px", borderRadius: 30, borderBottomRightRadius: 8 }}><Typed text={it.text} at={it.at} /></div>
          </Pop>);
        if (it.kind === "call") return (
          <Pop key={i} at={it.at} align="flex-start">
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 28, color: C.muted }}><span style={{ width: 16, height: 16, borderRadius: 4, background: C.action }} />{it.text}</div>
          </Pop>);
        return (
          <Pop key={i} at={it.at} align="flex-start">
            <div style={{ background: C.surface, fontSize: 34, lineHeight: 1.5, padding: "16px 26px", borderRadius: 30, borderBottomLeftRadius: 8 }}>
              {it.text}
              {it.rows ? (
                <div style={{ background: C.raised, border: `2px solid ${C.border}`, borderRadius: 20, padding: "8px 22px", margin: "12px 0", fontSize: 30 }}>
                  {it.rows.map(([k, v, tone], j) => (
                    <div key={j} style={{ display: "flex", justifyContent: "space-between", gap: 40, padding: "6px 0", borderTop: j ? `2px solid ${C.border}` : "none" }}>
                      <span style={{ color: C.muted }}>{k}</span>
                      {tone ? <Badge tone={tone}>{v}</Badge> : <span style={{ fontWeight: 700 }}>{v}</span>}
                    </div>))}
                </div>) : null}
              {it.after ?? null}
            </div>
          </Pop>);
      })}
    </div>
    <div style={{ position: "absolute", right: 72, bottom: 48, fontSize: 24, color: C.muted }}>대화 속 곡과 숫자는 예시예요</div>
  </AbsoluteFill>
);

const EndCard: React.FC = () => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const s = spring({ frame: f, fps, config: { damping: 200 } });
  const head = interpolate(f, [12, 70], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill style={{ background: C.bg, fontFamily, alignItems: "center", justifyContent: "center", gap: 44, color: C.text }}>
      <Img src={staticFile("rs-logo.png")} style={{ width: 220, height: 220, borderRadius: 40, opacity: s, transform: `scale(${0.85 + s * 0.15})` }} />
      <div style={{ fontSize: 78, fontWeight: 700, textAlign: "center", lineHeight: 1.2, letterSpacing: -2 }}>Suno 노래 한 곡을<br />세 채널에 올릴 영상으로</div>
      <div style={{ position: "relative", width: 620, height: 12, borderRadius: 6, background: C.border }}>
        <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 620 * head, background: C.action, borderRadius: 6 }} />
      </div>
      <div style={{ fontSize: 36, color: C.muted }}>업로드는 언제나 미리보기 뒤 내가 확인해요</div>
    </AbsoluteFill>
  );
};

const scene1: Item[] = [
  { kind: "me", text: "방금 만든 노래, 후렴 30초로 틱톡이랑 릴스용 세로 영상 만들어줘", at: 10 },
  { kind: "ai", text: "이렇게 만들까요?", at: 95, rows: [["비율", "9:16 세로"], ["구간", "00:48부터 30초"], ["가사", "가라오케, 세이프존 안"], ["음량", "-14 LUFS"]] },
  { kind: "me", text: "응, 만들어줘", at: 170 },
  { kind: "call", text: "영상 만들기 → 세이프존 확인 → 규격 검사", at: 195 },
  { kind: "ai", text: "다 만들었어요. 가사가 앱 버튼에 가리지 않고, 규격도 통과했어요.", at: 215 },
];
const scene2: Item[] = [
  { kind: "me", text: "유튜브, 릴스, 틱톡에 다 올려줘", at: 10 },
  { kind: "call", text: "업로드 미리보기", at: 55 },
  { kind: "ai", text: "올리기 전에 확인해 주세요.", at: 70, rows: [["유튜브", "비공개", "info"], ["인스타그램 릴스", "바로 공개", "warn"], ["틱톡", "앱 초안함", "info"]], after: "릴스는 확인하면 바로 공개돼요." },
  { kind: "me", text: "릴스는 내일. 유튜브랑 틱톡만", at: 175 },
  { kind: "call", text: "업로드", at: 205 },
  { kind: "ai", text: "올렸어요. 틱톡은 앱에서 캡션을 붙여 마무리해 주세요.", at: 220 },
];

export const ChatDemo: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Sequence durationInFrames={300}><Chat title="쇼츠용 세로 영상 만들기" items={scene1} /></Sequence>
    <Sequence from={300} durationInFrames={300}><Chat title="확인하고 올리기" items={scene2} /></Sequence>
    <Sequence from={600} durationInFrames={120}><EndCard /></Sequence>
  </AbsoluteFill>
);
