import React, {useEffect, useState} from 'react';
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

//API 사용 스위치 (false : 호출 가능 / true : 호출 중지)
const DEBUG_MODE = false;

const VtonResult = ({route, navigation}: any) => {
  const {userImg, itemImg, itemName} = route.params;

  const [isLoading, setIsLoading] = useState(true);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    // 디버그 모드가 아닐 때만 실제 API 호출
    if (!DEBUG_MODE) {
      handleGenerateVton();
    } else {
      // 디버그 모드일 때는 1초 뒤에 샘플 이미지 세팅
      setTimeout(() => {
        setResultImage(userImg);
        setIsLoading(false);
      }, 1000);
    }
  }, []);

  const handleGenerateVton = async () => {
    try {
      setIsLoading(true);
      setError(false);

      // 1. FormData 구성 (서버 스펙에 맞춘 키값 사용)
      const formData = new FormData();
      formData.append('user_image_url', userImg);
      formData.append('product_image_urls', itemImg);
      formData.append('product_note', itemName);

      console.log('--- VTON 생성 요청 시작 ---');

      // 2. API 호출
      const response = await fetch('https://api.samatti.com/v2/vton/generate', {
        method: 'POST',
        headers: {
          'Accept': 'application/json',
        },
        body: formData,
      });

      const data = await response.json();

      if (!response.ok) {
        console.log('서버 에러 상세:', data);
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      // 3. 응답 데이터 처리
      if (data && data.result_image_base64) {
        console.log('이미지 생성 성공!');
        // Base64 접두사 체크 및 추가
        const base64Data = data.result_image_base64.startsWith('data:image')
          ? data.result_image_base64
          : `data:image/png;base64,${data.result_image_base64}`;

        setResultImage(base64Data);
      } else {
        console.log('응답에 이미지 데이터가 없습니다.');
        setError(true);
      }
    } catch (err) {
      console.error('VTON API 호출 실패:', err);
      setError(true);
    } finally {
      setIsLoading(false);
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
  root: { flex: 1, backgroundColor: ROOT.black },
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
