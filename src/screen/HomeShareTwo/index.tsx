import React, {useContext, useMemo} from 'react';
import {Text, TouchableOpacity, View} from 'react-native';
import {Resources, ROOT, ScenceKey, SVGIcons} from '../../global';
import {AppContext} from '../../app/context/AppContext';
import {AppContextType, GenericRouteType} from '../../types';
import {formatText} from '../../utils/node';
import styles from './styles';
import BaseImage from '../../components/BaseImage';
import BaseTriangleIcon from '../../components/BaseTriangleIcon';

const HomeShareOne: React.FC<GenericRouteType> = ({navigation}) => {
  const {trans} = useContext<AppContextType>(AppContext);
  const goBackCloset = () =>
    navigation.navigate(ScenceKey.ClosetNavigator, {
      screen: ScenceKey.ClosetScreen
    });
  const transferTxtSplit = useMemo(
    () => trans.shareTwo.completed.split('/'),
    [trans.shareTwo.completed]
  );
  const goBack = () => navigation.goBack();

  return (
    <View style={styles.root}>
      <View style={styles.infoCont}>
        <View>
          <TouchableOpacity style={styles.goBack} onPress={goBack}>
            <SVGIcons.ArrowLeft />
            <Text style={styles.goBackTxt}>{trans.common.goBack}</Text>
          </TouchableOpacity>
          <Text style={styles.selectTxt}>
            {transferTxtSplit[0]}
            <Text style={styles.selectTxtWhite}>{transferTxtSplit[1]}</Text>
            {transferTxtSplit[2]}
          </Text>
          <View>{formatText(trans.shareTwo.note, styles.note)}</View>
          <TouchableOpacity style={styles.browseBtn} onPress={goBackCloset}>
            <Text style={styles.browseTxt}>{trans.shareTwo.browse}</Text>
            <SVGIcons.ArrowRight color={ROOT.black} size={30} />
          </TouchableOpacity>
        </View>
        <BaseImage
          source={Resources.handImg}
          isLocal
          style={styles.handImg}
          noBorder
        />
      </View>
      <View style={styles.barCodeCont}>
        <View style={styles.scan}>
          <BaseTriangleIcon
            color={ROOT.text_white}
            size={8}
            style={styles.triangle}
          />
          <Text style={styles.scanTxt}>{trans.shareTwo.scanQR}</Text>
        </View>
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
  );
};

export default HomeShareOne;
