import React, {
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from 'react';
import {Text, TextInput, TouchableOpacity, View} from 'react-native';
import styles from './styles';
import {
  INACTIVE_TIMEOUT,
  ROOT,
  ScenceKey,
  SCREEN_RATIO,
  SVGIcons
} from '../../global';
import {AppContext} from '../../app/context/AppContext';
import {AppContextType, GenericRouteType} from '../../types';
import Keypad from './components/Keypad';
import {AuthAPIController} from '../../api/auth';
import {RouteProp} from '@react-navigation/native';
import ReactNativeInactivity from 'react-native-inactivity';

const PHONE_REGEX = /(\d)(\d)(\d)(\d)(\d)(\d)(\d)(\d)(\d)(\d)/;

interface ParamsObject {
  taskId: string;
  fromVton?: boolean;
}

type ParamListBase = {
  [x: string]: ParamsObject;
};

interface Props {
  route: RouteProp<ParamListBase, string>;
  navigation: GenericRouteType['navigation'];
}

const HomeShareOne: React.FC<Props> = ({route, navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const [phone, setPhone] = useState('010');
  const isActive = useMemo(() => phone.length === 11, [phone]);

  const [isScreenActive, setScreenIsActive] = useState(true);

  useEffect(() => {
    return () => setScreenIsActive(false);
  }, []);

  const onPress = useCallback(
    (key: string) => {
      if (key === 'back') {
        setPhone(state => {
          if (state.length) {
            return state.substring(0, state.length - 1);
          }

          return state;
        });
      } else if (key === 'delete') {
        setPhone('');
      } else if (phone.length < 1) {
        setPhone(state => '010' + state + key);
      } else if (phone.length < 11) {
        setPhone(state => state + key);
      }
    },
    [phone.length]
  );

  const goBack = () => navigation.goBack();

  const sendPhone = () =>
    AuthAPIController.updatePhone(phone, route.params.taskId)
      .then(res => {
        if (res.success) {
          if (route.params.fromVton) {
            navigation.navigate(ScenceKey.VtonShareTwo);
          } else {
            navigation.navigate(ScenceKey.HomeShareTwo);
          }
        }
      })
      .catch(err => console.log(err));

  const onInActive = () => {
    navigation.navigate(ScenceKey.HomeScreen);
  };

  return (
    <ReactNativeInactivity
      isActive={isScreenActive}
      onInactive={onInActive}
      restartTimerOnActivityAfterExpiration={false}
      timeForInactivity={INACTIVE_TIMEOUT}
      loop={false}>
      <View style={styles.root}>
        <TouchableOpacity style={styles.goBack} onPress={goBack}>
          <SVGIcons.ArrowLeft />
        </TouchableOpacity>
        <View
          // eslint-disable-next-line react-native/no-inline-styles
          style={{
            alignSelf: 'center',
            justifyContent: 'center',
            alignItems: 'center',
            marginTop: 90 * SCREEN_RATIO
          }}>
          <Text style={styles.whiteTxt}>
            카 카 오 톡 으 로   분 석 결 과   받 고
          </Text>
          <Text style={styles.whiteTxt}>코 스 메 틱   1  만 원   할 인 권 도   받 으 세 요 !</Text>
        </View>
        <View style={styles.inputCont}>
          <TextInput
            style={styles.input}
            placeholder={trans.shareOne.noOnly}
            showSoftInputOnFocus={false}
            placeholderTextColor={ROOT.warm_grey}
            value={phone.replace(PHONE_REGEX, '$1$2$3-$4$5$6$7-$8$9$10')}
            maxLength={13}
          />
          <TouchableOpacity
            onPress={sendPhone}
            style={[styles.sentBtn, isActive && styles.sentBtnActive]}
            disabled={!isActive}>
            <Text style={[styles.sendTxt, isActive && styles.sentTxtActive]}>
              {trans.shareOne.send}
            </Text>
          </TouchableOpacity>
        </View>
        <Keypad onPress={onPress} />
      </View>
    </ReactNativeInactivity>
  );
};

export default HomeShareOne;
