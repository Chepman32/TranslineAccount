import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Animated,
  Easing,
  ImageSourcePropType,
  StatusBar,
  StyleSheet,
  useWindowDimensions,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';

const iconSource = require('../assets/image.png') as ImageSourcePropType;

const ICON_CYAN = '#12BFE2';
const ICON_WHITE = '#FFFFFF';
const SPLASH_BACKGROUND = '#FFFFFF';
const absoluteFill = {
  bottom: 0,
  left: 0,
  position: 'absolute' as const,
  right: 0,
  top: 0,
};

type SplashPart = {
  d: string;
  fill: string;
  offsetX: number;
  offsetY: number;
  rotation: number;
};

type AnimatedSplashScreenProps = {
  ready: boolean;
  onFinish: () => void;
};

export function AnimatedSplashScreen({
  ready,
  onFinish,
}: AnimatedSplashScreenProps) {
  const { width, height } = useWindowDimensions();
  const assembly = useRef(new Animated.Value(0)).current;
  const zoom = useRef(new Animated.Value(0)).current;
  const zoomStarted = useRef(false);
  const [assembled, setAssembled] = useState(false);

  const iconSize = useMemo(
    () => Math.min(184, Math.max(132, Math.min(width, height) * 0.38)),
    [height, width],
  );

  const endZoomScale = useMemo(
    () => (Math.max(width, height) / iconSize) * 2.15,
    [height, iconSize, width],
  );

  useEffect(() => {
    const animation = Animated.timing(assembly, {
      duration: 1000,
      easing: Easing.bezier(0.16, 1, 0.3, 1),
      toValue: 1,
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished) {
        setAssembled(true);
      }
    });

    return () => {
      animation.stop();
    };
  }, [assembly]);

  useEffect(() => {
    if (!ready || !assembled || zoomStarted.current) {
      return;
    }

    zoomStarted.current = true;

    const animation = Animated.timing(zoom, {
      duration: 500,
      easing: Easing.in(Easing.cubic),
      toValue: 1,
      useNativeDriver: true,
    });

    animation.start(({ finished }) => {
      if (finished) {
        onFinish();
      }
    });

    return () => {
      animation.stop();
    };
  }, [assembled, onFinish, ready, zoom]);

  const stageScale = zoom.interpolate({
    inputRange: [0, 1],
    outputRange: [1, endZoomScale],
  });

  const stageOpacity = zoom.interpolate({
    inputRange: [0, 0.82, 1],
    outputRange: [1, 1, 0],
  });

  const finalIconOpacity = assembly.interpolate({
    inputRange: [0, 0.9, 1],
    outputRange: [0, 0, 1],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={[styles.container, { opacity: stageOpacity }]}>
      <StatusBar barStyle="dark-content" backgroundColor={SPLASH_BACKGROUND} />
      <View
        style={[
          styles.iconAnchor,
          {
            height: iconSize,
            width: iconSize,
          },
        ]}>
        <Animated.View
          style={[
            styles.iconStage,
            {
              transform: [{ scale: stageScale }],
            },
          ]}>
          {SPLASH_PARTS.map((part, index) => {
            const translateX = assembly.interpolate({
              inputRange: [0, 1],
              outputRange: [part.offsetX * iconSize, 0],
            });
            const translateY = assembly.interpolate({
              inputRange: [0, 1],
              outputRange: [part.offsetY * iconSize, 0],
            });
            const rotate = assembly.interpolate({
              inputRange: [0, 1],
              outputRange: [`${part.rotation}deg`, '0deg'],
            });
            const partScale = assembly.interpolate({
              inputRange: [0, 1],
              outputRange: [0.72, 1],
            });

            return (
              <Animated.View
                key={`${part.d}-${index}`}
                style={[
                  styles.iconPart,
                  {
                    transform: [
                      { translateX },
                      { translateY },
                      { rotate },
                      { scale: partScale },
                    ],
                  },
                ]}>
                <Svg height="100%" viewBox="0 0 160 160" width="100%">
                  <Path d={part.d} fill={part.fill} />
                </Svg>
              </Animated.View>
            );
          })}
          <Animated.Image
            resizeMode="contain"
            source={iconSource}
            style={[styles.finalIcon, { opacity: finalIconOpacity }]}
          />
        </Animated.View>
      </View>
    </Animated.View>
  );
}

const makeRect = (x: number, y: number, width: number, height: number) =>
  `M${x} ${y}H${x + width}V${y + height}H${x}Z`;

const makeSlashParts = (
  y: number,
  left: number,
  right: number,
  height: number,
  skew: number,
  offsets: Pick<SplashPart, 'offsetX' | 'offsetY' | 'rotation'>[],
) =>
  offsets.map((offset, index) => {
    const start = index / offsets.length;
    const end = (index + 1) / offsets.length;
    const topLeft = left + skew + (right - left - skew) * start;
    const topRight = left + skew + (right - left - skew) * end;
    const bottomLeft = left + (right - skew - left) * start;
    const bottomRight = left + (right - skew - left) * end;

    return {
      d: `M${topLeft} ${y}L${topRight} ${y}L${bottomRight} ${
        y + height
      }L${bottomLeft} ${y + height}Z`,
      fill: ICON_WHITE,
      ...offset,
    };
  });

const CYAN_PARTS: SplashPart[] = [
  {
    d: 'M42 0H118C141.2 0 160 18.8 160 42V54H0V42C0 18.8 18.8 0 42 0Z',
    fill: ICON_CYAN,
    offsetX: -0.95,
    offsetY: -1.35,
    rotation: -18,
  },
  {
    d: makeRect(0, 54, 32, 28),
    fill: ICON_CYAN,
    offsetX: -1.75,
    offsetY: -0.55,
    rotation: 22,
  },
  {
    d: makeRect(32, 54, 32, 28),
    fill: ICON_CYAN,
    offsetX: -0.95,
    offsetY: -0.95,
    rotation: -11,
  },
  {
    d: makeRect(64, 54, 32, 28),
    fill: ICON_CYAN,
    offsetX: 0.1,
    offsetY: -1.55,
    rotation: 16,
  },
  {
    d: makeRect(96, 54, 32, 28),
    fill: ICON_CYAN,
    offsetX: 1.1,
    offsetY: -0.95,
    rotation: -24,
  },
  {
    d: makeRect(128, 54, 32, 28),
    fill: ICON_CYAN,
    offsetX: 1.8,
    offsetY: -0.42,
    rotation: 19,
  },
  {
    d: makeRect(0, 82, 32, 24),
    fill: ICON_CYAN,
    offsetX: -1.9,
    offsetY: 0.38,
    rotation: -26,
  },
  {
    d: makeRect(32, 82, 32, 24),
    fill: ICON_CYAN,
    offsetX: -1.08,
    offsetY: 1.05,
    rotation: 20,
  },
  {
    d: makeRect(64, 82, 32, 24),
    fill: ICON_CYAN,
    offsetX: -0.08,
    offsetY: 1.65,
    rotation: -12,
  },
  {
    d: makeRect(96, 82, 32, 24),
    fill: ICON_CYAN,
    offsetX: 0.95,
    offsetY: 1.05,
    rotation: 18,
  },
  {
    d: makeRect(128, 82, 32, 24),
    fill: ICON_CYAN,
    offsetX: 1.86,
    offsetY: 0.38,
    rotation: -18,
  },
  {
    d: 'M0 106H160V118C160 141.2 141.2 160 118 160H42C18.8 160 0 141.2 0 118V106Z',
    fill: ICON_CYAN,
    offsetX: 0.88,
    offsetY: 1.52,
    rotation: 14,
  },
];

const SLASH_OFFSETS = [
  [
    { offsetX: -1.5, offsetY: -1.12, rotation: -34 },
    { offsetX: 0.0, offsetY: -1.65, rotation: 17 },
    { offsetX: 1.52, offsetY: -1.08, rotation: 35 },
  ],
  [
    { offsetX: -1.78, offsetY: -0.35, rotation: 26 },
    { offsetX: -0.2, offsetY: -1.2, rotation: -19 },
    { offsetX: 1.62, offsetY: -0.32, rotation: 24 },
  ],
  [
    { offsetX: -1.68, offsetY: 0.42, rotation: -24 },
    { offsetX: 0.15, offsetY: 1.25, rotation: 20 },
    { offsetX: 1.74, offsetY: 0.48, rotation: -27 },
  ],
  [
    { offsetX: -1.44, offsetY: 1.16, rotation: 34 },
    { offsetX: 0.1, offsetY: 1.72, rotation: -18 },
    { offsetX: 1.42, offsetY: 1.2, rotation: -31 },
  ],
];

const WHITE_PARTS: SplashPart[] = [
  ...makeSlashParts(44, 66, 123, 11, 7, SLASH_OFFSETS[0]),
  ...makeSlashParts(65, 55, 120, 11, 7, SLASH_OFFSETS[1]),
  ...makeSlashParts(86, 44, 117, 11, 7, SLASH_OFFSETS[2]),
  ...makeSlashParts(107, 32, 114, 11, 7, SLASH_OFFSETS[3]),
];

const SPLASH_PARTS = [...CYAN_PARTS, ...WHITE_PARTS];

const styles = StyleSheet.create({
  container: {
    ...absoluteFill,
    alignItems: 'center',
    backgroundColor: SPLASH_BACKGROUND,
    justifyContent: 'center',
    zIndex: 20,
  },
  finalIcon: {
    ...absoluteFill,
    height: '100%',
    width: '100%',
  },
  iconAnchor: {
    overflow: 'visible',
  },
  iconPart: {
    ...absoluteFill,
  },
  iconStage: {
    flex: 1,
    overflow: 'visible',
  },
});
