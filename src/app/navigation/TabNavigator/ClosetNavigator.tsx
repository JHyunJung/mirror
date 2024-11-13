import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {ScenceKey} from '../../../global';
import ClosetScreen from '../../../screen/ClosetScreen';
import ClosetAIResult from '../../../screen/ClosetAIResult';

const Stack = createStackNavigator();

const HomeNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={ScenceKey.ClosetScreen}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ScenceKey.ClosetScreen} component={ClosetScreen} />
      <Stack.Screen
        name={ScenceKey.ClosetAIResult}
        component={ClosetAIResult}
      />
    </Stack.Navigator>
  );
};

export default React.memo(HomeNavigator);
