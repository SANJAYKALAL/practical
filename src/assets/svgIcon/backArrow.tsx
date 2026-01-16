import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const BackArrow = (props: SvgProps) => (
  <Svg width={24} height={24} fill="none" {...props}>
    <Path
      stroke="#1A1A1A"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M5 12h14m0 0-7-7m7 7-7 7"
    />
  </Svg>
);
export default BackArrow;
