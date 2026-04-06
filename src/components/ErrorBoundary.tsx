import React from 'react';
import {StyleSheet, Text, TouchableOpacity, View} from 'react-native';
import {FONT, ROOT, SCREEN_RATIO} from '../global';

interface State {
  hasError: boolean;
}

class ErrorBoundary extends React.Component<React.PropsWithChildren, State> {
  constructor(props: React.PropsWithChildren) {
    super(props);
    this.state = {hasError: false};
  }

  static getDerivedStateFromError(): State {
    return {hasError: true};
  }

  handleReset = () => {
    this.setState({hasError: false});
  };

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>문제가 발생했습니다</Text>
          <Text style={styles.message}>앱을 다시 시작해 주세요.</Text>
          <TouchableOpacity style={styles.button} onPress={this.handleReset}>
            <Text style={styles.buttonText}>다시 시도</Text>
          </TouchableOpacity>
        </View>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: ROOT.black,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40 * SCREEN_RATIO
  },
  title: {
    color: ROOT.white,
    fontFamily: FONT.pretendardBold,
    fontSize: 40 * SCREEN_RATIO,
    marginBottom: 20 * SCREEN_RATIO
  },
  message: {
    color: ROOT.greyDe,
    fontFamily: FONT.pretendardReg,
    fontSize: 28 * SCREEN_RATIO,
    marginBottom: 60 * SCREEN_RATIO,
    textAlign: 'center'
  },
  button: {
    backgroundColor: ROOT.primary,
    paddingHorizontal: 60 * SCREEN_RATIO,
    paddingVertical: 20 * SCREEN_RATIO,
    borderRadius: 10 * SCREEN_RATIO
  },
  buttonText: {
    color: ROOT.white,
    fontFamily: FONT.pretendardBold,
    fontSize: 30 * SCREEN_RATIO
  }
});
