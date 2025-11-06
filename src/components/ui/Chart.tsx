import React from 'react';
import { Dimensions } from 'react-native';
import { Svg, Path } from 'react-native-svg';

type Props = {
  values: number[];
  color?: string;
};

export const SmoothLineChart: React.FC<Props> = ({ values, color = '#198754' }) => {
  const width = Dimensions.get('window').width - 80;
  const height = 160;
  const max = Math.max(...values, 1);
  const step = width / (values.length - 1 || 1);
  const points = values.map((v, i) => ({ x: i * step, y: height - (v / max) * height }));

  const path = points.reduce((acc, p, i, arr) => {
    if (i === 0) return `M ${p.x} ${p.y}`;
    const prev = arr[i - 1];
    const cx = (prev.x + p.x) / 2;
    const cy = (prev.y + p.y) / 2;
    return acc + ` Q ${prev.x} ${prev.y}, ${cx} ${cy}`;
  }, '');

  return (
    <Svg width={width} height={height} style={{ alignSelf: 'center' }}>
      <Path d={path} stroke={color} strokeWidth={3} fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  );
};


