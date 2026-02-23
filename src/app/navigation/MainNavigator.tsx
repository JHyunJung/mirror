import React from 'react';
import {createStackNavigator} from '@react-navigation/stack';
import {ScenceKey} from '../../global';
import WelcomeScreen from '../../screen/WelcomeScreen';
import TabNavigator from './TabNavigator';
import AdminLogin from '../../screen/AdminLogin';
import WelcomeScreenMusinsa from "../../screen/WelcomeScreen/musinsa.tsx";
import VtonResult from "../../screen/VtonResult";

const Stack = createStackNavigator();

interface Props {
  initialRoute: string;
}

const CalendarNavigator: React.FC<Props> = ({initialRoute}) => {
  return (
    <Stack.Navigator
      initialRouteName={initialRoute}
      screenOptions={{headerShown: false}}>
      <Stack.Screen name={ScenceKey.AdminLogin} component={AdminLogin} />
      <Stack.Screen name={ScenceKey.WelcomeScreen} component={WelcomeScreen} />
      {/*<Stack.Screen name={ScenceKey.WelcomeScreen} component={WelcomeScreen} />*/}
      <Stack.Screen name={ScenceKey.TabNavigator} component={TabNavigator} />
      <Stack.Screen name={ScenceKey.VtonResult} component={VtonResult} />
    </Stack.Navigator>
  );
};

export default React.memo(CalendarNavigator);
