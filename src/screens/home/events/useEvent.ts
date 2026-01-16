import axios from 'axios';
import { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { RootState } from '../../../service/redux/store';
import {
  setEvents,
  toggleFavorite,
} from '../../../service/redux/storeData/favoritesSlice';

const useEvent = () => {
  const dispatch = useDispatch();
  const events = useSelector((state: RootState) => state.favorites.events);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      const response = await axios.post(
        'http://3.7.81.243/projects/plie-api/public/api/events-listing',
      );
      dispatch(setEvents(response.data.data.events));
    } catch (err) {
      console.log(err);
    }
  };

  const favFun = (eventId: number) => {
    dispatch(toggleFavorite(eventId));
  };

  return { data: events, favFun };
};

export default useEvent;
