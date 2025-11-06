import React from 'react';
import Svg, { Path, Circle, G, Rect, Polygon } from 'react-native-svg';

interface IconProps {
  size?: number;
  color?: string;
}

// Shein Icon - Stylized "S" in a circle
export const SheinIcon: React.FC<IconProps> = ({ size = 40, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" fill={color} opacity="0.2" />
    <Path
      d="M9 8c0-1.1.9-2 2-2h2c1.1 0 2 .9 2 2v1.5c0 .8-.7 1.5-1.5 1.5h-3c-.8 0-1.5-.7-1.5-1.5V8zm2 0v1.5h2V8h-2zm0 4.5v3c0 .8.7 1.5 1.5 1.5h3c.8 0 1.5-.7 1.5-1.5V16c0-1.1-.9-2-2-2h-2c-1.1 0-2 .9-2 2v.5zm2 0h2V16h-2v-3.5z"
      fill={color}
    />
  </Svg>
);

// Amazon Icon - A to Z with arrow
export const AmazonIcon: React.FC<IconProps> = ({ size = 40, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" fill={color} opacity="0.2" />
    <Path
      d="M8 7v10h2v-4h4v4h2V7h-2v4h-4V7H8z"
      fill={color}
    />
    <Path
      d="M16 7l-2 2 2 2v-4z"
      fill={color}
    />
    <Path
      d="M16 15l-2-2 2-2v4z"
      fill={color}
    />
    <Path
      d="M14 9h2v6h-2V9z"
      fill={color}
    />
  </Svg>
);

// Spotify Icon - Three sound waves
export const SpotifyIcon: React.FC<IconProps> = ({ size = 40, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Circle cx="12" cy="12" r="10" fill={color} opacity="0.2" />
    <Circle cx="8" cy="12" r="1.5" fill={color} />
    <Path
      d="M10 10c0 1.1.9 2 2 2s2-.9 2-2"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <Path
      d="M12 8c2.2 0 4 1.8 4 4s-1.8 4-4 4"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
    <Path
      d="M12 6c3.3 0 6 2.7 6 6s-2.7 6-6 6"
      stroke={color}
      strokeWidth="2"
      strokeLinecap="round"
      fill="none"
    />
  </Svg>
);

// Apple Icon - Apple logo
export const AppleIcon: React.FC<IconProps> = ({ size = 40, color = '#FFFFFF' }) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"
      fill={color}
    />
  </Svg>
);

