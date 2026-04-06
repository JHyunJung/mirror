import React, {useEffect, useMemo, useState} from 'react';
import {
  ActivityIndicator,
  ImageBackground,
  StyleSheet,
  View
} from 'react-native';
import {
  AIScanObjectDetails,
  AIAnalyseResult,
  Translation
} from '../../../types';
import {ROOT, SCREEN_RATIO, SCREEN_WIDTH} from '../../../global';
import {Canvas, Group, Mask, RoundedRect} from '@shopify/react-native-skia';
import InfoBox, {INFO_BOX_MAX_WIDTH, INFO_BOX_MIN_WIDTH} from './InfoBox';
import {
  getObjKeyMaxValueAndSum,
  objectKeyValueInverter
} from '../../../utils/common';
import {getBtmLineTopRT} from '../../../utils/ai';

interface Props {
  data?: AIAnalyseResult;
  measure: {
    width: number;
    height: number;
  };
  imgSize: {
    width: number;
    height: number;
  };
  imgUrl: string;
  trans: Translation;
  widthGap: number;
  isLoading: boolean;
  setIsLoading: React.Dispatch<React.SetStateAction<boolean>>;
  taskId?: string;
}

const ADJUST_RATIO_HEIGHT = 1;
const ADJUST_RATIO_WIDTH = 1;
const MIN_GAP = 16 * SCREEN_RATIO;

// const SCREEN_RATIO = 1;

const ImageAnalytic: React.FC<Props> = ({
  data,
  measure,
  imgSize,
  imgUrl,
  trans,
  widthGap,
  isLoading,
  setIsLoading,
  taskId
}) => {
  const {width, height} = measure;
  const [btmBoxHeight, setBtmBoxHeight] = useState(0);

  const outfitObject = useMemo(() => {
    if (!data || !data?.predict?.objects) {
      return;
    }

    const {
      predict: {objects}
    } = data;

    let outfit: any = {};

    if (objects?.outerwear || objects?.outer) {
      outfit.top = objects.outerwear ? objects.outerwear : !!objects?.outer;
    } else if (objects['shirt/blouse']) {
      outfit.top = objects['shirt/blouse'];
    } else if (objects?.top) {
      outfit.top = objects?.top;
    } else if (objects?.dress) {
      outfit.top = objects?.dress;
    }

    if (objects?.pants) {
      outfit.bottom = objects?.pants;
    } else if (objects?.skirt || objects?.one_piece) {
      outfit.bottom = objects?.skirt || objects?.one_piece;
    }

    return outfit;
  }, [data]);

  const imageRatio = useMemo(() => {
    if (height && width) {
      return {
        height: height / imgSize.height,
        width: width / imgSize.width
      };
    }

    return {
      height: 1,
      width: 1
    };
  }, [height, width, imgSize.height, imgSize.width]);

  const outfitSentiment = useMemo(() => {
    let partSentiment: any = {};

    if (
      data?.predict?.sentiment?.outerwear ||
      data?.predict?.sentiment?.outer
    ) {
      partSentiment.top = data?.predict.sentiment.outerwear
        ? data?.predict.sentiment.outerwear
        : !!data?.predict.sentiment?.outer;

      partSentiment.topName = trans.parts.outerwear;
    } else if (data?.predict?.sentiment['shirt/blouse']) {
      partSentiment.top = data?.predict?.sentiment['shirt/blouse'];
      partSentiment.topName = trans.parts['shirt/blouse'];
    } else if (data?.predict?.sentiment?.top) {
      partSentiment.top = data?.predict?.sentiment?.top;
      partSentiment.topName = trans.parts['shirt/blouse'];
    } else if (data?.predict?.sentiment?.dress) {
      partSentiment.top = data?.predict?.sentiment?.dress;
      partSentiment.topName = trans.parts.dress;
    }

    if (data?.predict?.sentiment?.pants) {
      partSentiment.bottom = data?.predict?.sentiment?.pants;
      partSentiment.bottomName = trans.parts.pants;
    } else if (
      data?.predict?.sentiment?.skirt ||
      data?.predict?.sentiment?.one_piece
    ) {
      partSentiment.bottom =
        data?.predict?.sentiment?.skirt || data?.predict?.sentiment?.one_piece;

      if (data?.predict.sentiment?.skirt) {
        partSentiment.bottomName = trans.parts.skirt;
      }

      if (data?.predict.sentiment?.one_piece) {
        // Once piece
        partSentiment.bottomName = trans.parts.onePiece;
      }
    }

    return Object.entries(partSentiment).reduce(
      (acc: Record<string, unknown>, [key, value]: any) => {
        const {max, sum} = getObjKeyMaxValueAndSum(value);

        if (key === 'bottomName' || key === 'topName') {
          acc[key] = value;
        } else {
          acc[key] = {
            value: objectKeyValueInverter(value)[max],
            percentage: Math.ceil((max / sum) * 100)
          };
        }

        return acc;
      },
      {}
    );
  }, [data?.predict?.sentiment, trans.parts]);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const topMeasurement = useMemo(() => {
    if (outfitObject?.top) {
      const {object_detection} = outfitObject.top as AIScanObjectDetails;

      return {
        x: object_detection[0] * imageRatio.width * ADJUST_RATIO_HEIGHT,
        y: object_detection[1] * imageRatio.height * ADJUST_RATIO_WIDTH,
        width: (object_detection[2] - object_detection[0]) * imageRatio.width,
        height: (object_detection[3] - object_detection[1]) * imageRatio.height
      };
    }
  }, [imageRatio, outfitObject?.top]);

  const bottomMeasurement = useMemo(() => {
    if (outfitObject?.bottom && imageRatio) {
      const {object_detection} = outfitObject?.bottom as AIScanObjectDetails;

      return {
        x: object_detection[0] * imageRatio.width * ADJUST_RATIO_HEIGHT,
        y: object_detection[1] * imageRatio.height * ADJUST_RATIO_WIDTH,
        width: (object_detection[2] - object_detection[0]) * imageRatio.width,
        height: (object_detection[3] - object_detection[1]) * imageRatio.height
      };
    }
  }, [imageRatio, outfitObject?.bottom]);

  const topInfoBox = useMemo(() => {
    let lineTop;
    let top;
    if (!topMeasurement) {
      return;
    }

    const {x, y, width: topWidth} = topMeasurement;
    const left = x;
    const right = width - x - topWidth;

    const isShortImg = y > height / 2;

    if (left > right) {
      const boxWidth = left - 40 * SCREEN_RATIO;
      const adjustedWidth =
        boxWidth > INFO_BOX_MAX_WIDTH
          ? INFO_BOX_MAX_WIDTH
          : boxWidth < INFO_BOX_MIN_WIDTH
          ? INFO_BOX_MIN_WIDTH
          : boxWidth;
      const boxLeft = left - adjustedWidth - 20 * SCREEN_RATIO;
      top = isShortImg ? y - 200 : 200;
      lineTop = y < top ? 20 : y - 140;

      // Left hand side
      return {
        isLeft: true,
        left: boxLeft + widthGap / 2,
        lineTop: isShortImg ? 200 : lineTop,
        top,
        width: adjustedWidth,
        gap: x - adjustedWidth - boxLeft
      };
    } else {
      const boxWidth = right - 40 * SCREEN_RATIO;
      lineTop = y - 30;

      const adjustedWidth =
        boxWidth > INFO_BOX_MAX_WIDTH
          ? INFO_BOX_MAX_WIDTH
          : boxWidth < INFO_BOX_MIN_WIDTH
          ? INFO_BOX_MIN_WIDTH
          : boxWidth;
      top = isShortImg ? y - 100 : 200;
      lineTop = y < top ? 10 : isShortImg ? 120 : lineTop - 120;

      // Right hand side
      return {
        isLeft: false,
        top,
        lineTop,
        left: x + topWidth + MIN_GAP - widthGap / 2,
        width: adjustedWidth,
        gap: MIN_GAP
      };
    }
  }, [height, topMeasurement, width, widthGap]);

  const bottomInfoBox = useMemo(() => {
    if (!bottomMeasurement) {
      return;
    }

    const {x, y, width: bottomWidth, height: bottomHeight} = bottomMeasurement;
    let left = x;
    let right = width - x - bottomWidth;
    const isShort = height - y - MIN_GAP > btmBoxHeight;
    const bottomRight = width - x - bottomWidth;

    if (topInfoBox && topMeasurement) {
      const {isLeft} = topInfoBox;

      const isOverlapsed = topMeasurement.y + topMeasurement.height > y;
      const isTallEnough =
        height -
          (isOverlapsed ? topMeasurement.y + topMeasurement.height : y) +
          20 >
        btmBoxHeight;

      if (isLeft) {
        // Top left hand side

        const topLeft = topMeasurement.x + topMeasurement.width;
        const bottomLeft = x + bottomWidth + MIN_GAP;
        left = topLeft > bottomLeft ? topLeft + MIN_GAP : bottomLeft;
        const isTopBigger = left > topLeft;
        const boxWidth = isTallEnough
          ? INFO_BOX_MAX_WIDTH
          : width + 80 * SCREEN_RATIO - left - MIN_GAP;

        const boxLeft = isTallEnough
          ? isOverlapsed
            ? x + bottomWidth + 20 * SCREEN_RATIO
            : left
          : isTopBigger
          ? left
          : x + bottomWidth + 20 * SCREEN_RATIO;

        const boxTop = isTallEnough
          ? isOverlapsed
            ? topMeasurement.y + topMeasurement.height + 20 * SCREEN_RATIO
            : y
          : y - btmBoxHeight + bottomHeight;

        const isInfoLower = boxTop > y;

        const lineTop =
          !isShort && !isInfoLower
            ? btmBoxHeight - bottomHeight + 25 * SCREEN_RATIO
            : 20;

        return {
          isLeft: false,
          top: boxTop,
          lineTop,
          left: boxLeft - widthGap / 4,
          width: boxWidth > INFO_BOX_MAX_WIDTH ? INFO_BOX_MAX_WIDTH : boxWidth,
          gap: boxLeft - x - bottomWidth
        };
      } else {
        // Top right hand side

        const boxWidth =
          left > 200 ? INFO_BOX_MIN_WIDTH : left - 40 * SCREEN_RATIO; // Info box width
        const topLeft = topMeasurement.x;
        const isTopBigger = left > topLeft;

        const boxTop = isTallEnough
          ? isOverlapsed
            ? topMeasurement.y + topMeasurement.height + 25 * SCREEN_RATIO
            : topMeasurement.y + topMeasurement.height + 20 * SCREEN_RATIO
          : y - btmBoxHeight + 60;

        const boxRight = isTallEnough
          ? isTopBigger
            ? isOverlapsed
              ? width - bottomMeasurement.x + 20 * SCREEN_RATIO
              : width - bottomMeasurement.x + 10
            : bottomRight + bottomWidth + 20 * SCREEN_RATIO
          : (isTopBigger
              ? width - topMeasurement.x
              : width - bottomMeasurement.x) +
            5 * SCREEN_RATIO; // Info box right position
        const gap = isTopBigger ? boxRight - bottomWidth - right : MIN_GAP;

        const lineTop =
          topMeasurement.y + topMeasurement.height - boxTop + 30 * SCREEN_RATIO;

        if (
          INFO_BOX_MIN_WIDTH / SCREEN_RATIO >
            (SCREEN_WIDTH - width) / 2 +
              (isOverlapsed ? topMeasurement.x : bottomMeasurement.x) /
                SCREEN_RATIO &&
          !isTallEnough
        ) {
          return null;
        }

        return {
          isLeft: true,
          top: boxTop,
          lineTop: getBtmLineTopRT(
            bottomMeasurement,
            lineTop,
            boxTop,
            btmBoxHeight
          ),
          isNarrow: false,
          right: boxRight - widthGap / 4,
          width: x + 39 > boxWidth ? INFO_BOX_MAX_WIDTH : INFO_BOX_MIN_WIDTH,
          gap
        };
      }
    }

    if (left > right) {
      return {
        isLeft: true,
        left: 20 * SCREEN_RATIO,
        lineTop: 20,
        top: y,
        width: left - 40 * SCREEN_RATIO,
        gap: 0
      };
    } else {
      return {
        isLeft: false,
        top: y,
        lineTop: 20,
        right: 20 * SCREEN_RATIO,
        width: right - 40 * SCREEN_RATIO,
        gap: 0
      };
    }
  }, [
    bottomMeasurement,
    width,
    height,
    btmBoxHeight,
    topInfoBox,
    topMeasurement,
    widthGap
  ]);

  if (
    isLoading ||
    (topMeasurement && !topMeasurement?.height) ||
    (bottomMeasurement && !bottomMeasurement?.height) ||
    !imageRatio ||
    !imgUrl
  ) {
    return (
      <View style={styles.root}>
        <ActivityIndicator size="large" style={styles.spinner} />
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <ImageBackground
        style={styles.background}
        source={{uri: imgUrl}}
        resizeMode="contain"
        borderRadius={10 * SCREEN_RATIO}>
        <Canvas style={styles.canvas}>
          <Mask
            mode="luminance"
            mask={
              <Group>
                <RoundedRect
                  x={0}
                  y={0}
                  height={height}
                  width={width}
                  r={10 * SCREEN_RATIO}
                  color="white"
                  opacity={0.75}
                />
                {/* Top Part */}
                {topMeasurement && (
                  <RoundedRect
                    x={topMeasurement?.x + widthGap / 2}
                    y={topMeasurement?.y}
                    height={topMeasurement?.height || 0}
                    width={topMeasurement?.width - widthGap || 0}
                    r={10 * SCREEN_RATIO}
                    color="black"
                  />
                )}
                {/* Bottom Part */}
                {bottomMeasurement && (
                  <RoundedRect
                    x={bottomMeasurement?.x + widthGap / 4}
                    y={bottomMeasurement?.y}
                    width={bottomMeasurement?.width - widthGap / 2 || 0}
                    height={bottomMeasurement?.height || 0}
                    r={10 * SCREEN_RATIO}
                    color="black"
                  />
                )}
              </Group>
            }>
            <RoundedRect
              x={0}
              y={0}
              width={width}
              height={height}
              style={'fill'}
              r={10 * SCREEN_RATIO}
              color="black"
            />
          </Mask>
          {bottomMeasurement && (
            <RoundedRect
              x={bottomMeasurement?.x + widthGap / 4}
              y={bottomMeasurement?.y}
              width={bottomMeasurement?.width - widthGap / 2 || 0}
              height={bottomMeasurement?.height || 0}
              r={10 * SCREEN_RATIO}
              strokeWidth={2 * SCREEN_RATIO}
              style="stroke"
              color={ROOT.primary}
            />
          )}
          {topMeasurement && (
            <RoundedRect
              x={topMeasurement?.x + widthGap / 2}
              y={topMeasurement?.y}
              height={topMeasurement?.height || 0}
              width={topMeasurement?.width - widthGap || 0}
              r={10 * SCREEN_RATIO}
              style="stroke"
              strokeWidth={2 * SCREEN_RATIO}
              color={ROOT.primary}
            />
          )}
        </Canvas>
        <InfoBox
          data={outfitObject?.top}
          coordinate={topInfoBox}
          sentiment={outfitSentiment?.top}
          part="top"
          name={outfitSentiment?.topName || trans.parts.etc}
          userImg={imgUrl}
          taskId={taskId}
        />
        <InfoBox
          data={outfitObject?.bottom}
          coordinate={bottomInfoBox}
          sentiment={outfitSentiment?.bottom as any}
          part="bottom"
          setHeight={setBtmBoxHeight}
          name={outfitSentiment?.bottomName || trans.parts.etc}
          userImg={imgUrl}
          taskId={taskId}
        />
      </ImageBackground>
    </View>
  );
};

export default ImageAnalytic;

const styles = StyleSheet.create({
  root: {
    flex: 1,
    borderRadius: 10 * SCREEN_RATIO
  },
  background: {
    flex: 1
  },
  canvas: {
    flex: 1
  },

  spinner: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center'
  }
});
