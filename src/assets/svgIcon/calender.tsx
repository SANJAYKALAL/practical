import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const Calender = (props: SvgProps) => (
  <Svg width={28} height={28} fill="none" {...props}>
    <Path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M22.167 4.667H5.833c-.644 0-1.166.522-1.166 1.166v16.334c0 .644.522 1.166 1.166 1.166h16.334c.644 0 1.166-.522 1.166-1.166V5.833c0-.644-.522-1.166-1.166-1.166Z"
    />
    <Path
      stroke="#000"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M18.667 18.667h.002v.002h-.002v-.002ZM14 18.667h.002v.002H14v-.002ZM9.333 18.667h.003v.002h-.003v-.002ZM18.667 14h.002v.002h-.002V14ZM14 14h.002v.002H14V14ZM9.333 14h.003v.002h-.003V14ZM4.667 9.333h18.666M18.667 2.333v2.334M9.333 2.333v2.334"
    />
  </Svg>
);
export default Calender;
