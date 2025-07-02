import React, {useContext, useRef} from 'react';
import {NavigationContainer} from '@react-navigation/native';
import {navigationRef, isReadyRef} from './navigation';
import MainNavigator from './navigation/MainNavigator';
import BasePopupNotice from '../components/BasePopupNotice';
import {AppContext} from './context/AppContext';
import {AppContextType} from '../types';
const NavContainer: React.FC = () => {
  const {
    openErrorModal,
    setOpenErrorModal,
    errorModal,
    setErrorModal,
    trans,
    initialRoute
  } = useContext<AppContextType>(AppContext);
  const routeNameRef = useRef<string>();

  const onReady = () => {
    console.log('navigation ready');
    //@ts-ignore
    isReadyRef.current = true;
  };

  if (!initialRoute) {
    return null;
  }

  const onStateChange = () => {
    const currentRouteName = navigationRef.current?.getCurrentRoute()?.name;
    routeNameRef.current = currentRouteName;
  };

  console.log('routeNameRef', routeNameRef.current);
  console.log('initialRoute', initialRoute);

  return (
    <>
      <NavigationContainer
        ref={navigationRef}
        onStateChange={onStateChange}
        onReady={onReady}>
        <MainNavigator initialRoute={initialRoute} />
      </NavigationContainer>
      <BasePopupNotice
        isVisible={openErrorModal}
        setVisible={setOpenErrorModal}
        name={errorModal}
        setErrorModal={setErrorModal}
        trans={trans}
      />
    </>
  );
};

export default NavContainer;
