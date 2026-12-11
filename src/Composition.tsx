import React from "react";
import {
  AbsoluteFill,
  CalculateMetadataFunction,
  Composition,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

type Props = {
  title?: string;
  subtitle?: string;
};

const colors = {
  bg: "#08111F",
  panel: "#101E31",
  cyan: "#20D9FF",
  orange: "#FF914D",
  green: "#54E38E",
  text: "#F7FAFC",
  muted: "#A8B6C7",
};

const calculateMetadata: CalculateMetadataFunction<Props> = ({ props }) => ({
  durationInFrames: 300,
  fps: 30,
  width: 1080,
  height: 1920,
  props,
});

const Card: React.FC<{
  label: string;
  index: number;
  color: string;
  icon: string;
}> = ({ label, index, color, icon }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const start = 34 + index * 42;
  const enter = spring({
    frame: frame - start,
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.7 },
  });
  const opacity = interpolate(frame, [start, start + 12], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const translateY = interpolate(enter, [0, 1], [55, 0]);
  const scale = interpolate(enter, [0, 1], [0.9, 1]);
  const pulse = 1 + Math.sin((frame - start) / 9) * 0.018;

  return (
    <div
      style={{
        position: "absolute",
        top: 650 + index * 190,
        left: 88,
        right: 88,
        height: 140,
        borderRadius: 28,
        opacity,
        transform: `translateY(${translateY}px) scale(${scale * pulse})`,
        transformOrigin: "center",
        background: `linear-gradient(115deg, ${colors.panel}, #132944)`,
        border: `2px solid ${color}66`,
        boxShadow: `0 16px 50px ${color}20`,
        display: "flex",
        alignItems: "center",
        direction: "rtl",
        padding: "0 30px",
        gap: 24,
      }}
    >
      <div
        style={{
          width: 72,
          height: 72,
          borderRadius: 22,
          background: `${color}20`,
          border: `2px solid ${color}`,
          color,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 36,
          fontWeight: 800,
          fontFamily: "Noto Sans Arabic, Arial",
        }}
      >
        {icon}
      </div>
      <div style={{ flex: 1 }}>
        <div
          style={{
            color: colors.text,
            fontSize: 42,
            fontWeight: 800,
            fontFamily: "Noto Sans Arabic, Arial",
            lineHeight: 1.2,
          }}
        >
          {label}
        </div>
        <div
          style={{
            marginTop: 8,
            color,
            fontSize: 22,
            fontWeight: 600,
            fontFamily: "Arial",
            letterSpacing: 1,
            direction: "ltr",
            textAlign: "right",
          }}
        >
          STEP 0{index + 1}
        </div>
      </div>
      <div style={{ color, fontSize: 42, fontFamily: "Arial" }}>←</div>
    </div>
  );
};

export const MyComposition = () => (
  <Composition
    id="AIWorkflowShort"
    component={MyComponent}
    durationInFrames={300}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      title: "من الفكرة إلى الفيديو",
      subtitle: "وكيل الذكاء الاصطناعي يسرّع العمل المتكرر",
    }}
    calculateMetadata={calculateMetadata}
  />
);

export const MyComponent: React.FC<Props> = ({
  title = "من الفكرة إلى الفيديو",
  subtitle = "وكيل الذكاء الاصطناعي يسرّع العمل المتكرر",
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame, fps, config: { damping: 16, stiffness: 100 } });
  const titleY = interpolate(intro, [0, 1], [80, 0]);
  const progress = interpolate(frame, [42, 250], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });
  const glow = 0.45 + Math.sin(frame / 16) * 0.12;

  return (
    <AbsoluteFill
      style={{
        background: colors.bg,
        color: colors.text,
        overflow: "hidden",
        fontFamily: "Noto Sans Arabic, Arial",
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 18%, ${colors.cyan}${Math.round(
            glow * 30,
          ).toString(16)} 0%, transparent 35%), linear-gradient(155deg, #08111F 0%, #0D1C30 100%)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          top: 110,
          left: 74,
          right: 74,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          opacity: interpolate(frame, [0, 25], [0, 1], {
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            color: colors.cyan,
            fontSize: 25,
            letterSpacing: 5,
            fontFamily: "Arial",
            fontWeight: 800,
          }}
        >
          AI STUDIO / 001
        </div>
        <div
          style={{
            width: 18,
            height: 18,
            borderRadius: 50,
            background: colors.orange,
            boxShadow: `0 0 26px ${colors.orange}`,
          }}
        />
      </div>

      <div
        style={{
          position: "absolute",
          top: 205,
          left: 70,
          right: 70,
          textAlign: "right",
          direction: "rtl",
          transform: `translateY(${titleY}px)`,
          opacity: intro,
        }}
      >
        <div
          style={{
            color: colors.text,
            fontSize: 78,
            fontWeight: 900,
            lineHeight: 1.15,
          }}
        >
          {title}
        </div>
        <div
          style={{
            marginTop: 30,
            color: colors.muted,
            fontSize: 34,
            lineHeight: 1.45,
            fontWeight: 500,
          }}
        >
          {subtitle}
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          top: 570,
          left: 90,
          right: 90,
          height: 5,
          borderRadius: 10,
          background: "#29415A",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            width: `${progress * 100}%`,
            height: "100%",
            background: `linear-gradient(90deg, ${colors.cyan}, ${colors.orange})`,
            boxShadow: `0 0 24px ${colors.cyan}`,
          }}
        />
      </div>

      <Card label="بحث وتحليل" index={0} color={colors.cyan} icon="⌕" />
      <Card label="كتابة السيناريو" index={1} color={colors.orange} icon="✦" />
      <Card label="تصميم المشاهد" index={2} color={colors.green} icon="◈" />
      <Card label="مونتاج ونشر" index={3} color={colors.cyan} icon="▶" />

      <div
        style={{
          position: "absolute",
          bottom: 90,
          left: 72,
          right: 72,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          direction: "rtl",
          color: colors.muted,
          fontSize: 24,
          fontWeight: 600,
        }}
      >
        <span>الفكرة والقرار الإبداعي لك</span>
        <span style={{ color: colors.orange, fontFamily: "Arial" }}>REMOTION</span>
      </div>
    </AbsoluteFill>
  );
};
