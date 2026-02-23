import {StyleSheet} from "react-native";
import {FONT, ROOT, SCREEN_RATIO} from "../../global";

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: ROOT.black },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  container: {
    alignItems: 'center',
    paddingBottom: 80 * SCREEN_RATIO,
    paddingHorizontal: 30 * SCREEN_RATIO
  },
  header: {
    marginTop: 80 * SCREEN_RATIO,
    marginBottom: 40 * SCREEN_RATIO,
  },
  completeTxt: {
    color: ROOT.oceanBlue,
    fontSize: 40 * SCREEN_RATIO,
    fontFamily: FONT.pretendardBold,
    marginBottom: 10 * SCREEN_RATIO,
  },
  subTitle: {
    color: ROOT.white,
    fontSize: 45 * SCREEN_RATIO,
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
    height: 1300 * SCREEN_RATIO, // 화면에 맞게 약간 조정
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
  statusText: { color: ROOT.white, marginTop: 15 * SCREEN_RATIO, fontSize: 18 * SCREEN_RATIO },
  errorText: { color: '#ff6b6b', fontSize: 18 * SCREEN_RATIO, marginBottom: 20 },
  retryBtn: { padding: 15 * SCREEN_RATIO, backgroundColor: ROOT.oceanBlue, borderRadius: 10 },
  retryText: { color: '#fff', fontWeight: 'bold' },
});
