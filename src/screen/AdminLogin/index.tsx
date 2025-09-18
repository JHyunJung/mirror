import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState
} from 'react';
import {Text, TextInput, TouchableOpacity, View} from 'react-native';
import GradientBackgroundWrapper from '../../components/GradientBackgroundWrapper';
import {
  backgroundGradColors,
  keyboard,
  keyboard2,
  keyboard3,
  ROOT,
  ScenceKey,
  secureStorage
} from '../../global';
import {
  AppContextType,
  GenericRouteType,
  PermissionContextType
} from '../../types';
import {AppContext} from '../../app/context/AppContext';
import {CommonActions} from '@react-navigation/native';
import styles from './styles';
import {REGEX} from '../../utils/common';
import {AuthAPIController} from '../../api/auth';
import {
  secureRemoveAValue,
  secureStoreAValue,
  removeLocalDataAll
} from '../../utils/data';
import BaseVirtualKeyboard from '../../components/BaseVirtualKeyboard';
import {PermissionContext} from '../../app/context/PermissionContext';

type ActiveField = 'email' | 'password';

const controlKeys = ['up', 'back', '!#1', '1/2', 'ABC', '2/2'];

const AdminLogin: React.FC<GenericRouteType> = ({navigation}) => {
  const [email, setEmail] = useState('samatti.co@gmail.com');
  const [password, setPassword] = useState('samatti1234');
  const {
    trans: {auth},
    handlePopupNotice
  } = useContext<AppContextType>(AppContext);
  const {setUpdateWeather} =
    useContext<PermissionContextType>(PermissionContext);
  const adminNote = useMemo(() => auth.adminNote.split('/'), [auth.adminNote]);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [buttonActive, setButtonActive] = useState(false);
  const [activeField, setActiveField] = useState<ActiveField | null>(null);
  const emailRef = useRef<TextInput>(null);
  const passwordRef = useRef<TextInput>(null);
  const [vKeyboard, setVKeyboard] = useState(keyboard);

  const onEmailChange = (txt: string) => setEmail(txt);
  const onPasswordChange = (txt: string) => setPassword(txt);

  useEffect(() => {
    const isValid = REGEX.email.test(email);

    if (email.length && !isValid) {
      setEmailError(auth.invalidEmail);
    } else {
      setEmailError(null);
    }
  }, [auth.invalidEmail, email]);

  useEffect(() => {
    if (!emailError && password.length && email.length) {
      setButtonActive(true);
    } else {
      setButtonActive(false);
    }
  }, [email.length, emailError, password.length]);

  const isPasswordActive = useMemo(() => password.length, [password.length]);
  const onSubmit = () => {
    secureRemoveAValue(secureStorage.token);
    removeLocalDataAll();

    AuthAPIController.loginEmail(email, password)
      .then(res => {
        if (res.success) {
          secureStoreAValue(res.data, secureStorage.token).then(() => {
            setUpdateWeather(state => !state);
            navigation.dispatch(
              CommonActions.reset({
                index: 0,
                routes: [
                  {
                    name: ScenceKey.WelcomeScreen
                  }
                ]
              })
            );
          });
        } else {
          handlePopupNotice('invalidInfo');
        }
      })
      .catch(err => {
        console.error('login failed', err);
      });
  };

  const onEmailFocus = () => setActiveField('email');
  const onPasswordFocus = () => setActiveField('password');
  const onEmailBlur = () => {
    if (!activeField) {
      setActiveField(null);
    }
  };

  const onPasswordBlur = () => {
    if (!activeField) {
      setActiveField(null);
    }
  };

  const onKeyPress = useCallback(
    (key: string) => {
      if (!controlKeys.includes(key)) {
        if (!activeField) {
          return;
        } else if (activeField === 'email') {
          setEmail(state => state + key);
        } else {
          setPassword(state => state + key);
        }
      }

      if (key === 'back') {
        if (!activeField) {
          return;
        } else if (activeField === 'email') {
          setEmail(state => state.substring(0, state.length - 1));
        } else {
          setPassword(state => state.substring(0, state.length - 1));
        }
      }

      if (key === 'up') {
        setVKeyboard(state =>
          Object.entries(state).reduce(
            (acc: Record<string, string[]>, [k, value]) => {
              if (k !== '1') {
                const isUpperCase = value[4] !== value[4].toLowerCase();

                const newValue = value.map(item => {
                  if (!controlKeys.includes(item))
                    return isUpperCase
                      ? item.toLowerCase()
                      : item.toUpperCase();

                  return item;
                });

                acc[k] = newValue;
              } else {
                acc[k] = value;
              }
              return acc;
            },
            {}
          )
        );
      }

      if (key === '!#1') {
        setVKeyboard(state =>
          Object.entries(state).reduce(
            (acc: Record<string, string[]>, [k, v]) => {
              if (k !== '1') {
                acc[k] = keyboard2[+k];
              } else {
                acc[k] = v;
              }

              return acc;
            },
            {}
          )
        );
      }

      if (key === 'ABC') {
        setVKeyboard(keyboard);
      }

      if (key === '1/2') {
        setVKeyboard(state =>
          Object.entries(state).reduce(
            (acc: Record<string, string[]>, [k, v]) => {
              if (k !== '1') {
                acc[k] = keyboard3[+k];
              } else {
                acc[k] = v;
              }

              return acc;
            },
            {}
          )
        );
      }

      if (key === '2/2') {
        setVKeyboard(state =>
          Object.entries(state).reduce(
            (acc: Record<string, string[]>, [k, v]) => {
              if (k !== '1') {
                acc[k] = keyboard2[+k];
              } else {
                acc[k] = v;
              }

              return acc;
            },
            {}
          )
        );
      }
    },
    [activeField]
  );

  return (
    <GradientBackgroundWrapper
      colors={backgroundGradColors}
      styles={styles.root}>
      <Text style={styles.title}>{auth.login}</Text>
      <View style={styles.description}>
        <Text style={styles.adminNote}>{adminNote[0]}</Text>
        <Text style={styles.adminNote}>{adminNote[1]}</Text>
      </View>
      <TextInput
        value={email}
        ref={emailRef}
        onFocus={onEmailFocus}
        onBlur={onEmailBlur}
        showSoftInputOnFocus={false}
        onChangeText={onEmailChange}
        placeholder={auth.enterEmail}
        placeholderTextColor={ROOT.warm_grey}
        style={[
          styles.input,
          email.length && !emailError ? styles.inputActive : undefined,
          email.length && emailError ? styles.invalid : undefined
        ]}
      />
      {emailError ? <Text style={styles.errorTxt}>{emailError}</Text> : null}
      <TextInput
        value={password}
        ref={passwordRef}
        secureTextEntry
        onFocus={onPasswordFocus}
        onBlur={onPasswordBlur}
        showSoftInputOnFocus={false}
        onChangeText={onPasswordChange}
        placeholder={auth.enterPassword}
        placeholderTextColor={ROOT.warm_grey}
        style={[
          styles.input,
          isPasswordActive ? styles.inputActive : undefined
        ]}
      />
      <TouchableOpacity
        style={[
          styles.button,
          !buttonActive ? styles.buttonInactive : undefined
        ]}
        disabled={!buttonActive}
        onPress={onSubmit}>
        <Text
          style={[
            styles.buttonTxt,
            !buttonActive ? styles.btnTxtInactive : undefined
          ]}>
          {auth.login}
        </Text>
      </TouchableOpacity>
      <BaseVirtualKeyboard onPress={onKeyPress} keyboard={vKeyboard} />
    </GradientBackgroundWrapper>
  );
};

export default AdminLogin;
