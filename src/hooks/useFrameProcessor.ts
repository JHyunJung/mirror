import {useFrameProcessor} from 'react-native-vision-camera';
import {runOnJS} from 'react-native-reanimated';

export const useCustomFrameProcessor = (
  onFrameProcessed: (data: any) => void
) => {
  return useFrameProcessor(frame => {
    'worklet';

    if (!frame) return;

    // Ensure the frame is rotated correctly
    const correctedOrientation = (() => {
      switch (frame.orientation) {
        case 'landscape-right': // Landscape Right
          return 0; // Adjust to landscape
        case 'landscape-left': // Landscape Left
          return 180; // Adjust to landscape
        default:
          return frame.orientation; // Default
      }
    })();

    // Pass the corrected frame to JS
    runOnJS(onFrameProcessed)({
      buffer: frame.buffer,
      orientation: correctedOrientation
    });
  }, []);
};
