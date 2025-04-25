import {useRef, useState, useEffect} from 'react';
import {StyleProp, StyleSheet, Text, TextStyle} from 'react-native';

interface Props {
  description: string;
  onComplete?: () => void;
  style?: StyleProp<TextStyle>;
}

interface TimeOuts {
  cursorTimeout: NodeJS.Timeout | undefined;
  typingTimeout: NodeJS.Timeout | undefined;
  firstNewLineTimeout: NodeJS.Timeout | undefined;
  secondNewLineTimeout: NodeJS.Timeout | undefined;
}

const AnimatedText: React.FC<Props> = ({description, onComplete, style}) => {
  const [text, setText] = useState('');
  const [cursorColor, setCursorColor] = useState('transparent');
  const [messageIndex, setMessageIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);
  const [timeouts, setTimeouts] = useState<TimeOuts>({
    cursorTimeout: undefined,
    typingTimeout: undefined,
    firstNewLineTimeout: undefined,
    secondNewLineTimeout: undefined
  });
  const [isAnimated, setIsAnimated] = useState(true);

  const textRef = useRef(text);
  textRef.current = text;

  const cursorColorRef = useRef(cursorColor);
  cursorColorRef.current = cursorColor;

  const messageIndexRef = useRef(messageIndex);
  messageIndexRef.current = messageIndex;

  const textIndexRef = useRef(textIndex);
  textIndexRef.current = textIndex;

  const timeoutsRef = useRef<TimeOuts>(timeouts);
  timeoutsRef.current = timeouts;

  const typingAnimation = () => {
    if (textIndexRef.current < description[messageIndexRef.current].length) {
      setText(
        textRef.current +
          description[messageIndexRef.current].charAt(textIndexRef.current)
      );
      setTextIndex(textIndexRef.current + 1);

      const updatedTimeouts = {...timeoutsRef.current};
      updatedTimeouts.typingTimeout = setTimeout(typingAnimation, 50);
      setTimeouts(updatedTimeouts);
    } else if (messageIndexRef.current + 1 < description.length) {
      setMessageIndex(messageIndexRef.current + 1);
      setTextIndex(0);

      const updatedTimeouts = {...timeoutsRef.current};
      updatedTimeouts.firstNewLineTimeout = setTimeout(newLineAnimation, 5);
      updatedTimeouts.secondNewLineTimeout = setTimeout(newLineAnimation, 10);
      updatedTimeouts.typingTimeout = setTimeout(typingAnimation, 5);
      setTimeouts(updatedTimeouts);
    } else {
      clearInterval(timeoutsRef.current.cursorTimeout);
      setCursorColor('transparent');

      if (onComplete) {
        onComplete();
      }
    }
  };

  const newLineAnimation = () => {
    setText(textRef.current);
  };

  const cursorAnimation = () => {
    if (cursorColorRef.current === 'transparent') {
      setCursorColor('#8EA960');
    } else {
      setCursorColor('transparent');
    }
  };

  useEffect(() => {
    const updatedTimeouts = {...timeoutsRef.current};
    updatedTimeouts.typingTimeout = setTimeout(typingAnimation, 20);
    updatedTimeouts.cursorTimeout = setInterval(cursorAnimation, 250);
    setTimeouts(updatedTimeouts);

    return () => {
      clearTimeout(timeoutsRef.current.typingTimeout);
      clearTimeout(timeoutsRef.current.firstNewLineTimeout);
      clearTimeout(timeoutsRef.current.secondNewLineTimeout);
      clearInterval(timeoutsRef.current.cursorTimeout);
    };
  }, []);

  const stopAnim = () => {
    messageIndexRef.current = description.length - 1;
    clearInterval(timeoutsRef.current.cursorTimeout);
    setCursorColor('transparent');
    setIsAnimated(false);
    onComplete && setTimeout(onComplete, 300);
  };

  return (
    <Text style={style} onPress={stopAnim}>
      {isAnimated ? text : description}
      <Text style={{color: cursorColor, fontSize: 35}}>|</Text>
    </Text>
  );
};

export default AnimatedText;
