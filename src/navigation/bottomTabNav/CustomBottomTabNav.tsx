import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import styles from './customBottomTabNav.style';
import SvgIndex from '../../assets/svgIndex';

const CustomBottomTab: React.FC<BottomTabBarProps> = ({
  state,
  navigation,
}) => {
  const insets = useSafeAreaInsets();
  return (
    <View style={{ paddingBottom: insets.bottom }}>
      <View style={styles.bottomTabContainer}>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('search')}
          style={styles.tabItem}
        >
          <SvgIndex.search />
          <Text style={[styles.tabText]}>Search</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('events')}
          style={styles.tabItem}
        >
          <SvgIndex.calender />
          <Text style={[styles.tabText]}>Events</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('favourite')}
          style={styles.tabItem}
        >
          <SvgIndex.heart />
          <Text style={[styles.tabText]}>Favourite</Text>
        </TouchableOpacity>
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => navigation.navigate('profile')}
          style={styles.tabItem}
        >
          <SvgIndex.profile />
          <Text style={[styles.tabText]}>Profile</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default CustomBottomTab;
