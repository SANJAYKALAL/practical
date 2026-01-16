import { StyleSheet } from 'react-native';
import color from '../../../theme/color';
import font from '../../../theme/font';

export const styles = StyleSheet.create({
  container: {
    backgroundColor: color.white,
    padding: 10,
    shadowColor: color.black,
    shadowOpacity: 0.1,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
    justifyContent: 'center',
    paddingVertical: 20,
  },

  title: {
    fontSize: 26,
    fontFamily: font.robotoSemiBold,
    marginLeft: 26,
    alignItems: 'center',
    marginTop: 20,
    color: '#0F0F0F',
  },
  subtext: {
    fontSize: 16,
    fontFamily: font.robotoRegular,
    marginLeft: 26,
    alignItems: 'center',
    color: color.gray,
  },
});
