import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface Event {
  event_id: number;
  isFavorite: number;
  [key: string]: any;
}

interface EventState {
  events: Event[];
}

const initialState: EventState = {
  events: [],
};

const eventSlice = createSlice({
  name: 'events',
  initialState,
  reducers: {
    setEvents: (state, action: PayloadAction<Event[]>) => {
      state.events = action.payload;
    },

    toggleFavorite: (state, action: PayloadAction<number>) => {
      const event = state.events.find(e => e.event_date_id === action.payload);

      if (event) {
        event.isFavorite = event.isFavorite === 1 ? 0 : 1;
      }
    },
  },
});

export const { setEvents, toggleFavorite } = eventSlice.actions;
export default eventSlice.reducer;
