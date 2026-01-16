import { StyleSheet } from 'react-native';
import color from '../../theme/color';
import font from '../../theme/font';

export const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: color.white,
    marginHorizontal: 10,
    borderRadius: 16,
    marginBottom: 16,
    alignItems: 'center',
    flex: 1,
  },
  image: {
    height: 80,
    width: 80,
    resizeMode: 'cover',
    borderRadius: 10,
    margin: 12,
  },
  content: {
    flex: 1,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  title: {
    fontSize: 16,
    color: '#181A1F',
    fontFamily: font.robotoSemiBold,
    flex: 1,
    marginTop: 12,
  },
  arrow: {
    marginLeft: 10,
  },
  dateRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  date: {
    paddingVertical: 5,
    fontSize: 12,
    fontFamily: font.robotoMedium,
    color: '#34A853',
  },
  location: {
    fontSize: 11,
    fontFamily: font.robotoRegular,
    color: '#828282',
    paddingVertical: 5,
    right: 10,
  },
  price: {
    fontSize: 11,
    color: '#828282',
    fontFamily: font.robotoMedium,
  },
  bottomRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  tags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  tag: {
    marginRight: 8,
    marginBottom: 9,
    paddingHorizontal: 10,
    paddingVertical: 4,
    backgroundColor: '#F5F7FC',
    borderRadius: 25,
    marginTop: 6,
  },
  tagText: {
    fontSize: 12,
    color: '#181A1F',
    fontFamily: font.robotoRegular,
  },
  actions: {
    flexDirection: 'row',
    gap: 9,
    marginRight: 10,
    position: 'absolute',
    right: -8,
  },
});
