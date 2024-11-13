import React, {ReactNode} from 'react';
import AppContextProvider from './AppContext';
import ItemContextProvider from './ItemContext';
import PermissionContextProvider from './PermissionContext';

interface Props {
  children: ReactNode;
}

const ContextProvider: React.FC<Props> = ({children}) => {
  return (
    <AppContextProvider>
      <PermissionContextProvider>
        <ItemContextProvider>{children}</ItemContextProvider>
      </PermissionContextProvider>
    </AppContextProvider>
  );
};

export default ContextProvider;
