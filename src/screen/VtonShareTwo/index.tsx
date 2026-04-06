import React, {useContext, useEffect, useState} from 'react';
import {Text, View} from 'react-native';
import {
  INACTIVE_TIMEOUT,
  Resources,
  ROOT,
  ScenceKey,
  SCREEN_RATIO,
  SVGIcons
} from '../../global';
import {AppContext} from '../../app/context/AppContext';
import {AppContextType, GenericRouteType} from '../../types';
import {formatText} from '../../utils/node';
import styles from '../HomeShareTwo/styles';
import BaseImage from '../../components/BaseImage';
import BaseTriangleIcon from '../../components/BaseTriangleIcon';
import ReactNativeInactivity from 'react-native-inactivity';

const VtonShareTwo: React.FC<GenericRouteType> = ({navigation, route}) => {
  const vtonId = (route?.params as {vtonId?: string})?.vtonId;
  const {trans} = useContext<AppContextType>(AppContext);
  const transferTxtSplit = trans.shareTwo.completed.split('/');

  const [isScreenActive, setScreenIsActive] = useState(true);

  useEffect(() => {
    return () => setScreenIsActive(false);
  }, []);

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
        <View style={styles.infoCont}>
          <View
            style={{
              alignItems: 'center',
              justifyContent: 'center',
              width: '100%'
            }}>
            <SVGIcons.GreenCheck />
            <Text style={styles.selectTxt}>
              {transferTxtSplit[0]}
              {transferTxtSplit[1]}
              {transferTxtSplit[2]}
            </Text>
            <View>{formatText(trans.shareTwo.note, styles.note)}</View>
            <BaseTriangleIcon
              color={ROOT.black}
              size={34}
              style={{
                transform: [
                  {
                    rotateZ: '180deg'
                  }
                ],
                marginTop: 32 * SCREEN_RATIO
              }}
            />
          </View>
        </View>
        <View style={styles.barCodeCont}>
          <View style={styles.barcodes}>
            <View style={styles.deviceCont}>
              <BaseImage
                style={styles.code}
                source={Resources.qrAndroid}
                isLocal
              />
              <Text style={styles.deviceTxt}>{trans.shareTwo.android}</Text>
            </View>
            <View style={styles.deviceCont}>
              <BaseImage
                style={styles.code}
                source={Resources.qrIphone}
                isLocal
              />
              <Text style={styles.deviceTxt}>{trans.shareTwo.ios}</Text>
            </View>
          </View>
        </View>
      </View>
    </ReactNativeInactivity>
  );
};

export default VtonShareTwo;
