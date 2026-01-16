import { View, Text, FlatList, StatusBar } from 'react-native';
import React from 'react';
import CustomHeader from '../../../component/common/customHeader/CustomHeader';
import useEvent from './useEvent';
import EventCard from '../../../component/cards/EventCard';
import { styles } from './event.style';

const Events = () => {
  const { data, favFun } = useEvent();
  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor="white" />

      <CustomHeader title="Hello Renzo!" subText="Are you ready to dance?" />
      <FlatList
        data={data}
        keyExtractor={item => item.event_date_id?.toString()}
        style={styles.list}
        renderItem={({ item, index }) => (
          <EventCard
            item={item}
            onFavPress={() => favFun(item.event_date_id)}
            index={index}
          />
        )}
      />
    </View>
  );
};

export default Events;
