import {CommonActions, NavigationContainerRef} from '@react-navigation/native';
import React, {createRef} from 'react';

export const isReadyRef = createRef<boolean>();
export const navigationRef: React.RefObject<NavigationContainerRef<any>> =
  createRef();

const navigate = (routeName: string, params?: any) => {
  if (isReadyRef.current && navigationRef.current) {
    navigationRef.current.navigate(routeName, params);
  } else {
    // Do something if app hasn't mounted
  }
};

const changeStack = (stackName: string) => {
  resetRoot(stackName);
};

const resetRoot = (routeName: string) => {
  if (isReadyRef.current && navigationRef.current) {
    navigationRef.current.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [{name: routeName}]
      })
    );
  }
};

const navigation = {
  navigate,
  changeStack,
  resetRoot
};

export default navigation;
