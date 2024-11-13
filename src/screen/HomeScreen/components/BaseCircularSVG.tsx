import React, {FC, useMemo} from 'react';
import {View, StyleSheet} from 'react-native';
import Svg, {Circle} from 'react-native-svg';
import {ROOT, SCREEN_RATIO} from '../../../global';

type PieChartProps = {
  size?: number;
  strokeWidth?: number;
  data: any;
  count: number;
  children: React.ReactNode;
  isCloset?: boolean;
};

export type PieChartDataItem = {
  color: string;
  percent: number;
};

export type PieChartData = PieChartDataItem[];

export const PieChartSegment: FC<{
  center: number;
  radius: number;
  strokeWidth: number;
  color: string;
  circumference: number;
  angle: number;
  percent: number;
}> = ({center, radius, strokeWidth, circumference, color, angle, percent}) => {
  return (
    <Circle
      cx={center}
      cy={center}
      r={radius}
      strokeWidth={strokeWidth}
      stroke={color}
      strokeDasharray={circumference}
      originX={center}
      originY={center}
      strokeDashoffset={circumference * (1 - percent)}
      rotation={angle}
      strokeLinecap="round"
      // @ts-ignore
      // animatedProps={animatedProps}
    />
  );
};

const BaseCircularSVG: React.FC<PieChartProps> = ({
  size = 273 * SCREEN_RATIO,
  strokeWidth = 20 * SCREEN_RATIO,
  data,
  count,
  children,
  isCloset
}) => {
  const center = size / 2;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const list = useMemo(() => {
    if (!data) {
      return {};
    }

    let angle = 0;

    return Object.entries(data).reduce(
      (acc: Record<string, unknown>, [key, value]) => {
        if (value.value) {
          acc[key] = {...value, angle};

          angle += parseInt(((value.value / count) * 360).toFixed(0), 10);
        } else {
          acc[key] = {...value, angle: 0};
        }

        return acc;
      },
      {}
    );
  }, [count, data]);

  return (
    <View>
      {/* <Text style={styles.titleStyle}>Pie Chart</Text> */}
      <View
        style={[
          {width: size, height: size},
          styles.rotate,
          isCloset && styles.rotateCloset
        ]}>
        <Svg viewBox={`0 0 ${size} ${size}`} fill="none">
          <PieChartSegment
            center={center}
            radius={radius}
            circumference={circumference}
            angle={360}
            color={isCloset ? ROOT.greyish_brown : ROOT.blue_grey}
            percent={1}
            strokeWidth={strokeWidth}
          />
          {(Object.values(list) as []).map(
            (item: any & {angle: number}, index: number) => {
              if (!item.value) {
                return null;
              }

              return (
                <PieChartSegment
                  key={`${item.color}-${index}`}
                  center={center}
                  radius={radius}
                  circumference={circumference}
                  angle={item.angle}
                  color={item.color}
                  percent={item.value / count}
                  strokeWidth={strokeWidth}
                />
              );
            }
          )}
        </Svg>
      </View>
      <View style={styles.childNode}>{children}</View>
    </View>
  );
};

export default BaseCircularSVG;

const styles = StyleSheet.create({
  rotate: {
    transform: [{rotateZ: '-90deg'}],
    backgroundColor: ROOT.primary
  },

  rotateCloset: {
    backgroundColor: ROOT.black
  },

  childNode: {
    position: 'absolute',
    top: 32.5 * SCREEN_RATIO,
    left: 32.5 * SCREEN_RATIO
  }
});
