import { StyleSheet, Dimensions } from 'react-native';
import font from '../../theme/font';
import color from '../../theme/color';

const { height } = Dimensions.get('window');

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: color.white,
  },

  bgImage: {
    height: height * 0.38,
  },

  logoText: {
    fontSize: 72,
    alignSelf: 'center',
    fontFamily: font.ComfortaaRegular,
    letterSpacing: -1.5,
    marginTop: 20,
  },

  galleryIcon: {
    height: 52,
    width: 52,
    alignSelf: 'center',
    resizeMode: 'contain',
    marginTop: '20%',
  },

  label: {
    fontSize: 16,
    fontFamily: font.robotoRegular,
    color: '#333',
    marginLeft: 46,
    marginTop: 14,
    lineHeight: 24,
  },

  input: {
    backgroundColor: color.white,
    borderRadius: 4,
    marginHorizontal: 48,
    marginTop: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    elevation: 5,
    color: '#828282',
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: color.white,
    borderRadius: 4,
    marginHorizontal: 48,
    marginTop: 10,
    paddingHorizontal: 12,
    elevation: 5,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 8,
    fontFamily: font.robotoRegular,
    color: '#828282',
  },

  forgotText: {
    alignSelf: 'flex-end',
    marginRight: 46,
    marginTop: 6,
    fontSize: 12,
    color: '#828282',
    fontFamily: font.robotoRegular,
  },

  signInBtn: {
    backgroundColor: '#21D393',
    paddingVertical: 10,
    borderRadius: 4,
    alignSelf: 'flex-end',
    marginRight: 46,
    marginTop: 24,
    alignItems: 'center',
  },

  signInText: {
    paddingHorizontal: 18,
    color: color.white,
    fontSize: 16,
    fontFamily: font.robotoMedium,
  },

  signupText: {
    alignSelf: 'flex-end',
    marginRight: 46,
    marginTop: 15,
    fontSize: 12,
    fontFamily: font.robotoRegular,
    color: color.black,
  },

  signupLink: {
    textDecorationLine: 'underline',
  },

  dividerWrapper: {
    marginHorizontal: 36,
    marginTop: 48,
  },

  divider: {
    height: 1,
    backgroundColor: '#4F4F4F',
  },

  orText: {
    position: 'absolute',
    alignSelf: 'center',
    top: -11,
    backgroundColor: color.white,
    paddingHorizontal: 10,
  },

  socialContainer: {
    flexDirection: 'row',
    alignSelf: 'center',
    marginTop: 32,
    gap: 17,
  },

  socialIcon: {
    height: 56,
    width: 56,
    resizeMode: 'contain',
  },

  guestText: {
    alignSelf: 'flex-end',
    marginRight: 46,
    marginTop: 36,
    marginBottom: 20,
    fontSize: 12,
    color: '#828282',
    fontFamily: font.robotoRegular,
  },

  error: {
    fontSize: 12,
    color: color.red,
    marginLeft: 46,
    fontFamily: font.robotoRegular,
    marginTop: 5,
  },
});
