import Events from '../../screens/home/events/Events';
import Favourite from '../../screens/home/favourites/Favourites';
import Profile from '../../screens/home/profile/Profile';
import Search from '../../screens/home/search/Search';
import { BottomTabParams } from './bottomTabNavParams';

export const bottomTabs: {
  id: number;
  name: keyof BottomTabParams;
  component: React.ComponentType<any>;
}[] = [
  { id: 1, name: 'search', component: Search },
  { id: 2, name: 'favourite', component: Favourite },
  { id: 3, name: 'events', component: Events },
  { id: 4, name: 'profile', component: Profile },
];
