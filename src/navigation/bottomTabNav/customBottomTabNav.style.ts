import { StyleSheet } from 'react-native';
import font from '../../theme/font';
import color from '../../theme/color';

const styles = StyleSheet.create({
  bottomTabContainer: {
    height: 71,
    backgroundColor: color.white,
    flexDirection: 'row',
    alignItems: 'center',
  },
  tabItem: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    height: 24,
    width: 24,
  },
  tabText: {
    fontSize: 10,
    fontFamily: font.robotoRegular,
    color: color.black,
  },
});

export default styles;
