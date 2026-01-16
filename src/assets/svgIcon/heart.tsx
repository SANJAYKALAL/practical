import * as React from 'react';
import Svg, { SvgProps, Path } from 'react-native-svg';
const Heart = (props: SvgProps) => (
  <Svg width={22} height={20} fill="none" {...props}>
    <Path
      stroke="#1A1A1A"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.5}
      d="M19.208 2.341A5.255 5.255 0 0 0 17.5 1.164a5.122 5.122 0 0 0-4.028 0 5.255 5.255 0 0 0-1.708 1.177L10.75 3.388 9.736 2.34A5.183 5.183 0 0 0 6.014.751a5.183 5.183 0 0 0-3.722 1.59A5.52 5.52 0 0 0 .75 6.181a5.52 5.52 0 0 0 1.542 3.841l8.458 8.728 8.458-8.728a5.445 5.445 0 0 0 1.141-1.762 5.58 5.58 0 0 0 0-4.157 5.445 5.445 0 0 0-1.141-1.762Z"
    />
  </Svg>
);
export default Heart;
