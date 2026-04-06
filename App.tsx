// App.tsx
import React, {useEffect} from 'react';
import {StatusBar} from 'react-native';
import 'react-native-gesture-handler';
import Orientation from 'react-native-orientation-locker';

import NavContainer from './src/app';
import ContextProvider from './src/app/context';
import {QueryClient, QueryClientProvider, useQuery, useQueryClient} from '@tanstack/react-query';
import {checkForMirrorUpdate, getMirrorAppVersion} from './src/utils/download';
import ErrorBoundary from './src/components/ErrorBoundary';

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      retry: 1,
    },
  },
});

// 부팅용 래퍼: 버전 정보 선반영
const AppBootstrap: React.FC<React.PropsWithChildren> = ({children}) => {
  const qc = useQueryClient();

  // 이 쿼리는 앱 시작 시 단 1회 수행 (성공하든 실패하든 캐시에 상태가 남음)
  const { isFetching } = useQuery({
    queryKey: ['mirror-version'],
    queryFn: getMirrorAppVersion,
    staleTime: 10 * 60 * 1000,
    gcTime: 30 * 60 * 1000,
    retry: 1,
  });

  // 부팅 블로킹이 싫다면 로딩 뷰 대신 children을 바로 그려도 됨.
  // 다만 PermissionContext에서는 캐시의 현재 값을 조건부로 읽게 설계해 두었음.
  if (isFetching && !qc.getQueryData(['mirror-version'])) {
    return null; // 필요시 스플래시/로딩 뷰
  }
  return <>{children}</>;
};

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
    return () => clearInterval(interval);
  }, []);

  return (
    <ErrorBoundary>
      <StatusBar hidden />
      <QueryClientProvider client={queryClient}>
        <AppBootstrap>
          <ContextProvider>
            <NavContainer />
          </ContextProvider>
        </AppBootstrap>
      </QueryClientProvider>
    </ErrorBoundary>
  );
}

export default App;
