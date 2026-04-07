import React, {useEffect, useRef, useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import FastImage from 'react-native-fast-image';
import GIFS from '../../../assets/gif';
import {ROOT, SCREEN_RATIO, FONT, ScenceKey} from '../../global';
import {Config} from '../../global/config';
import {isValidToken} from '../../utils/auth';
import {NavigationProp, ParamListBase, RouteProp} from '@react-navigation/native';

//API 사용 스위치 (false : 호출 가능 / true : 호출 중지)
const DEBUG_MODE = false;

interface VtonResultParams {
  userImg: string;
  itemImg: string;
  itemName: string;
  taskId?: string;
  productId?: string;
}

type VtonResultRoute = {
  VtonResult: VtonResultParams;
};

interface Props {
  navigation: NavigationProp<ParamListBase>;
  route: RouteProp<VtonResultRoute, 'VtonResult'>;
}

const VtonResult: React.FC<Props> = ({route, navigation}) => {
  const {userImg, itemImg, itemName, taskId, productId} = route.params;

  const [isLoading, setIsLoading] = useState(true);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [vtonId, setVtonId] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const isMounted = useRef(true);

  useEffect(() => {
    return () => {
      isMounted.current = false;
    };
  }, []);

  useEffect(() => {
    if (!DEBUG_MODE) {
      handleGenerateVton();
    } else {
      const timer = setTimeout(() => {
        if (isMounted.current) {
          setResultImage(userImg);
          setIsLoading(false);
        }
      }, 1000);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleGenerateVton = async () => {
    try {
      if (isMounted.current) {
        setIsLoading(true);
        setError(false);
      }

      const token = await isValidToken();

      const formData = new FormData();
      formData.append('userImageUrl', userImg);
      formData.append('productImageUrls', itemImg);
      formData.append('productNote', itemName);

      const response = await fetch(Config.VTON_API_URL, {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
          ...(token ? {Authorization: token} : {}),
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const resultBase64 = data?.data?.resultImageBase64;
      if (data?.success && resultBase64) {
        const base64Data = resultBase64.startsWith('data:image')
          ? resultBase64
          : `data:image/png;base64,${resultBase64}`;

        if (isMounted.current) {
          setResultImage(base64Data);
          setVtonId(data.data.resultId);
        }
      } else {
        if (isMounted.current) {
          setError(true);
        }
      }
    } catch (err) {
      if (isMounted.current) {
        setError(true);
      }
    } finally {
      if (isMounted.current) {
        setIsLoading(false);
      }
    }
  };

  return (
    <View style={styles.root}>
      {isLoading ? (
        <View style={styles.center}>
          <View style={styles.analyzeCont}>
            <Text style={styles.analyseTxt}>AI가 옷을 입혀드리고 있어요!</Text>
            <Text style={styles.statusText}>시간이 조금 걸리니 기다려 주세요.</Text>
          </View>
          <FastImage
            source={GIFS.sandClock}
            // eslint-disable-next-line react-native/no-inline-styles
            style={{width: 200 * SCREEN_RATIO, height: 200 * SCREEN_RATIO}}
            resizeMode="contain"
          />
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Text style={styles.errorText}>이미지 생성 중 오류가 발생했습니다.</Text>
          <TouchableOpacity style={styles.retryBtn} onPress={handleGenerateVton}>
            <Text style={styles.retryText}>다시 시도하기</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
          {/* 헤더 섹션 */}
          <View style={styles.header}>
            <Text style={styles.completeTxt}>✨ 갈아입기 완료!</Text>
            <Text style={styles.subTitle}>추천 아이템을 입었을 때 내 모습은?</Text>
          </View>

          {/* 메인 이미지 카드 */}
          <View style={styles.card}>
            <View style={styles.imageContainer}>
              {resultImage && (
                <FastImage
                  source={{uri: resultImage}}
                  style={styles.fullImage}
                  resizeMode={FastImage.resizeMode.contain}
                />
              )}
            </View>
            <View style={styles.itemInfo}>
              <Text style={styles.itemNameTag}>착용 아이템</Text>
              <Text style={styles.itemNameText}>{itemName}</Text>
            </View>
          </View>

          {/* 하단 버튼 영역 */}
          <View style={styles.footer}>
            {taskId && (
              <TouchableOpacity
                style={styles.shareBtn}
                onPress={() => navigation.navigate(ScenceKey.HomeNavigator, {screen: ScenceKey.VtonShareOne, params: {taskId, vtonId}})}
              >
                <Text style={styles.shareBtnText}>카카오톡으로 공유하기</Text>
              </TouchableOpacity>
            )}

            <TouchableOpacity
              style={styles.backBtn}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backBtnText}>분석 결과로 돌아가기</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.homeBtn}
              onPress={() => navigation.navigate(ScenceKey.HomeScreen as any)}
            >
              <Text style={styles.homeBtnText}>처음으로</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      )}
    </View>
  );
};

export default VtonResult;

const styles = StyleSheet.create({
  root: {flex: 1, backgroundColor: ROOT.black},
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: {
    alignItems: 'center',
    paddingBottom: 80 * SCREEN_RATIO,
    paddingHorizontal: 30 * SCREEN_RATIO
  },
  analyzeCont: {
    marginTop: 255 * SCREEN_RATIO,
    alignSelf: 'center',
    // width: 648 * SCREEN_RATIO,
    // height: 121 * SCREEN_RATIO,
    justifyContent: 'center',
    alignItems: 'center'
  },
  analyseTxt: {
    color: ROOT.white,
    fontFamily: FONT.eliceBold,
    fontSize: 45 * SCREEN_RATIO,
    letterSpacing: -10 * SCREEN_RATIO
  },
  header: {
    marginTop: 80 * SCREEN_RATIO,
    marginBottom: 40 * SCREEN_RATIO,
    alignItems: 'left'
  },
  completeTxt: {
    color: ROOT.oceanBlue,
    fontSize: 40 * SCREEN_RATIO,
    fontFamily: FONT.pretendardBold,
    marginBottom: 10 * SCREEN_RATIO,
  },
  subTitle: {
    color: ROOT.white,
    fontSize: 50 * SCREEN_RATIO,
    fontFamily: FONT.eliceBold,
    opacity: 0.8,
    letterSpacing: -12 * SCREEN_RATIO
  },
  card: {
    width: '100%',
    backgroundColor: '#151515',
    borderRadius: 20 * SCREEN_RATIO,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#333',
  },
  imageContainer: {
    width: '100%',
    height: 1200 * SCREEN_RATIO, // 화면에 맞게 약간 조정
    backgroundColor: '#000',
  },
  fullImage: {
    width: '100%',
    height: '100%',
  },
  itemInfo: {
    padding: 25 * SCREEN_RATIO,
    backgroundColor: '#1a1a1a',
  },
  itemNameTag: {
    color: ROOT.oceanBlue,
    fontSize: 18 * SCREEN_RATIO,
    fontFamily: FONT.pretendardBold,
    marginBottom: 5 * SCREEN_RATIO
  },
  itemNameText: {
    color: ROOT.white,
    fontSize: 28 * SCREEN_RATIO,
    fontFamily: FONT.pretendardBold,
  },
  footer: {
    width: '100%',
    marginTop: 50 * SCREEN_RATIO,
    gap: 15 * SCREEN_RATIO
  },
  shareBtn: {
    width: '100%',
    height: 90 * SCREEN_RATIO,
    backgroundColor: '#FEE500',
    borderRadius: 15 * SCREEN_RATIO,
    justifyContent: 'center',
    alignItems: 'center'
  },
  shareBtnText: {
    color: '#191919',
    fontSize: 28 * SCREEN_RATIO,
    fontFamily: FONT.pretendardBold
  },
  backBtn: {
    width: '100%',
    height: 90 * SCREEN_RATIO,
    backgroundColor: ROOT.oceanBlue,
    borderRadius: 15 * SCREEN_RATIO,
    justifyContent: 'center',
    alignItems: 'center'
  },
  backBtnText: {
    color: ROOT.white,
    fontSize: 28 * SCREEN_RATIO,
    fontFamily: FONT.pretendardBold
  },
  homeBtn: {
    width: '100%',
    height: 90 * SCREEN_RATIO,
    backgroundColor: 'transparent',
    borderRadius: 15 * SCREEN_RATIO,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#444'
  },
  homeBtnText: {
    color: '#aaa',
    fontSize: 26 * SCREEN_RATIO,
    fontFamily: FONT.pretendardBold
  },
  statusText: { fontFamily:FONT.pretendardMed, color: ROOT.white, marginTop: 15 * SCREEN_RATIO, fontSize: 30 * SCREEN_RATIO },
  errorText: { color: '#ff6b6b', fontSize: 18 * SCREEN_RATIO, marginBottom: 20 },
  retryBtn: { padding: 15 * SCREEN_RATIO, backgroundColor: ROOT.oceanBlue, borderRadius: 10 },
  retryText: { color: '#fff', fontWeight: 'bold' },
});
