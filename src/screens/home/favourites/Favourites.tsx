import { View, FlatList, StatusBar } from 'react-native';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import CustomHeader from '../../../component/common/customHeader/CustomHeader';
import EventCard from '../../../component/cards/EventCard';
import { RootState } from '../../../service/redux/store';
import { toggleFavorite } from '../../../service/redux/storeData/favoritesSlice';
import { styles } from '../events/event.style';

const Favourite = () => {
  const dispatch = useDispatch();

  const favouriteEvents = useSelector((state: RootState) =>
    state.favorites.events.filter(e => e.isFavorite === 1),
  );

  const onUnFav = (eventId: number) => {
    dispatch(toggleFavorite(eventId));
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle={'dark-content'} backgroundColor="white" />

      <CustomHeader title="Hello Renzo!" subText="Are you ready to dance?" />
      <FlatList
        data={favouriteEvents}
        keyExtractor={item => item.event_date_id.toString()}
        style={{ marginTop: 40 }}
        renderItem={({ item, index }) => (
          <EventCard
            item={item}
            index={index}
            onFavPress={() => onUnFav(item.event_date_id)}
          />
        )}
      />
    </View>
  );
};

export default Favourite;
