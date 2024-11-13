import React from 'react';
import {ScenceKey} from '../../../global';
import {
  MaterialTopTabBarProps,
  createMaterialTopTabNavigator
} from '@react-navigation/material-top-tabs';
import TabHeader from '../components/TabHeader';
import HomeNavigator from './HomeNavigator';
import ClosetNavigator from './ClosetNavigator';

const Stack = createMaterialTopTabNavigator();

const TabNavigator = () => {
  const renderHeader = (props: MaterialTopTabBarProps) => (
    <TabHeader navigation={props.navigation} state={props.state} />
  );

  return (
    <Stack.Navigator
      initialRouteName={ScenceKey.HomeNavigator}
      tabBar={renderHeader}>
      <Stack.Screen name={ScenceKey.HomeNavigator} component={HomeNavigator} />
      <Stack.Screen
        name={ScenceKey.ClosetNavigator}
        component={ClosetNavigator}
      />
    </Stack.Navigator>
  );
};

export default React.memo(TabNavigator);
