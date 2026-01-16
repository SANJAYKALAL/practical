import Login from '../../screens/auth/Login';

import BottomTabNav from '../bottomTabNav/BottomTabNav';
import { RootStackParams } from './rootStackParams';

export const stackScreens: {
  name: keyof RootStackParams;
  component: React.ComponentType<any>;
}[] = [
  { name: 'login', component: Login },
  { name: 'bottomTabs', component: BottomTabNav },
];
