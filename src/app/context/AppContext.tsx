import React, {useLayoutEffect, useState} from 'react';
import {lang} from '../../../assets/lang';
import {PopupModalContentName} from '../../types';
import {isValidToken} from '../../utils/auth';
import {
  ScenceKey
  // secureStorage
} from '../../global';
// import {secureRemoveAValue, removeLocalDataAll} from '../../utils/data';

const AppContext = React.createContext<any>(null);

const langObj: any = {
  en: lang.en,
  ko: lang.ko
};

export interface PreviousScreen {
  prev: string | null;
  current: string | null;
}

const language = 'ko';

const AppContextProvider: React.FC<{children: React.ReactNode}> = ({
  children
}) => {
  const [showQRButton, setShowQRButton] = useState(true);
  const [initialRoute, setInitialRoute] = useState<string>();
  const [backdrop, setBackDrop] = useState(false);
  const [errorModal, setErrorModal] = useState<PopupModalContentName>();
  const [openErrorModal, setOpenErrorModal] = useState<boolean>(false);

  const handlePopupNotice = (type: PopupModalContentName) => {
    if (!type) {
      return;
    }
    setErrorModal(type);
    setOpenErrorModal(true);
  };

  useLayoutEffect(() => {
    isValidToken()
      .then(token => {
        // console.log(token);

        if (typeof token === 'string') {
          setInitialRoute(ScenceKey.WelcomeScreen);
        } else {
          setInitialRoute(ScenceKey.AdminLogin);
        }
      })
      .catch(err => console.log(err));
  }, []);

  // Hard remove tokens
  // secureRemoveAValue(secureStorage.token);
  // removeLocalDataAll();

  return (
    <AppContext.Provider
      value={{
        ...langObj[language],
        language,
        showQRButton,
        setShowQRButton,
        backdrop,
        setBackDrop,
        errorModal,
        openErrorModal,
        handlePopupNotice,
        setOpenErrorModal,
        setErrorModal,
        initialRoute,
        setInitialRoute
      }}>
      {children}
    </AppContext.Provider>
  );
};
export {AppContext};
export default AppContextProvider;
