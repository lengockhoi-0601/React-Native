
import React from 'react';
import Svg, {
  Rect,
  Circle,
  Path,
  Line,
} from 'react-native-svg';

import { COLORS } from '../constants/theme';

export default function GeometricArt({
  size = 110,
  variant = 'hero',
}) {
  if (variant === 'logo') {
    return (
      <Svg width={size} height={size} viewBox="0 0 100 100">
        <Rect width="50" height="50" fill={COLORS.red} />
        <Circle cx="75" cy="25" r="25" fill={COLORS.blue} />
        <Path d="M0 100 L50 50 V100Z" fill={COLORS.yellow} />
        <Rect
          x="50"
          y="50"
          width="50"
          height="50"
          fill={COLORS.black}
        />
      </Svg>
    );
  }

  return (
    <Svg
      width={size}
      height={size * 1.3}
      viewBox="0 0 120 156"
    >
      <Rect
        width="120"
        height="156"
        fill="none"
        stroke={COLORS.black}
      />

      {[20, 40, 60, 80, 100].map(x => (
        <Line
          key={x}
          x1={x}
          y1="0"
          x2={x}
          y2="156"
          stroke={COLORS.line}
          strokeWidth="0.6"
        />
      ))}

      <Circle cx="60" cy="50" r="45" fill={COLORS.yellow} />

      <Path
        d="M15 50 A45 45 0 0 0 105 50Z"
        fill={COLORS.red}
      />

      <Rect
        x="38"
        y="50"
        width="44"
        height="100"
        fill={COLORS.blue}
      />

      <Path
        d="M38 105 L82 150 H38Z"
        fill={COLORS.black}
      />

      <Circle
        cx="60"
        cy="50"
        r="13"
        fill={COLORS.background}
      />
    </Svg>
  );
}
