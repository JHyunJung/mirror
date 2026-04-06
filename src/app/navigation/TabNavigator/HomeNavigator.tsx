import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {ScenceKey} from '../../../global';
import HomeScreen from '../../../screen/HomeScreen';
import HomeQR from '../../../screen/HomeQR';
import HomeAIScan from '../../../screen/HomeAIScan';
import HomeCamera from '../../../screen/HomeCamera';
import HomeAIResult from '../../../screen/HomeAIResult';
import HomeShareOne from '../../../screen/HomeShareOne';
import HomeShareTwo from '../../../screen/HomeShareTwo';
import VtonShareOne from '../../../screen/VtonShareOne';
import VtonShareTwo from '../../../screen/VtonShareTwo';

const Stack = createStackNavigator();

const HomeNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={ScenceKey.HomeScreen}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ScenceKey.HomeScreen} component={HomeScreen} />
      <Stack.Screen name={ScenceKey.HomeQR} component={HomeQR} />
      <Stack.Screen name={ScenceKey.HomeAIScan} component={HomeAIScan} />
      <Stack.Screen name={ScenceKey.HomeCamera} component={HomeCamera} />
      <Stack.Screen name={ScenceKey.HomeAIResult} component={HomeAIResult} />
      <Stack.Screen name={ScenceKey.HomeShareOne} component={HomeShareOne} />
      <Stack.Screen name={ScenceKey.HomeShareTwo} component={HomeShareTwo} />
      <Stack.Screen name={ScenceKey.VtonShareOne} component={VtonShareOne} />
      <Stack.Screen name={ScenceKey.VtonShareTwo} component={VtonShareTwo} />
    </Stack.Navigator>
  );
};

export default React.memo(HomeNavigator);
