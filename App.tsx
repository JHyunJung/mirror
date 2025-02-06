import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import 'react-native-gesture-handler';
import Orientation from 'react-native-orientation-locker';

import NavContainer from './src/app';
import ContextProvider from './src/app/context';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import {checkForMirrorUpdate} from './src/utils/download';

export const queryClient = new QueryClient();

function App(): React.JSX.Element {
  useEffect(() => {
    Orientation.lockToPortrait();
    const interval = setInterval(async () => {
      const res = await checkForMirrorUpdate();
      console.log('update check');
      if (res !== 'network') {
        clearInterval(interval);
      }
    }, 2000);
  }, []);

  return (
    <>
      <StatusBar hidden />
      <QueryClientProvider client={queryClient}>
        <ContextProvider>
          <NavContainer />
        </ContextProvider>
      </QueryClientProvider>
    </>
  );
}

export default App;
