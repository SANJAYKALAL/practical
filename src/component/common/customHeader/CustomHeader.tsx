import { View, Text, Image, TouchableOpacity } from 'react-native';
import React from 'react';
import { styles } from './customHeader.style';

const CustomHeader: React.FC<CustomHeaderProps> = ({ title, subText }) => {
  return (
    <View style={styles.container}>
      {title && <Text style={styles.title}>{title}</Text>}
      {subText && <Text style={styles.subtext}>{subText}</Text>}
    </View>
  );
};

export default CustomHeader;
