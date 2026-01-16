import { NavigatorScreenParams } from '@react-navigation/native';
import { BottomTabParams } from '../bottomTabNav/bottomTabNavParams';

export type RootStackParams = {
  bottomTabs: NavigatorScreenParams<BottomTabParams>;
  login: undefined;
};
