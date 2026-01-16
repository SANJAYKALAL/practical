import { View, Text, StatusBar } from 'react-native';
import React from 'react';
import CustomHeader from '../../../component/common/customHeader/CustomHeader';

const Profile = () => {
  return (
    <View>
      <StatusBar barStyle={'dark-content'} backgroundColor="white" />

      <CustomHeader title="Hello Renzo!" subText="Are you ready to dance?" />

      <Text>Profile</Text>
    </View>
  );
};

export default Profile;
