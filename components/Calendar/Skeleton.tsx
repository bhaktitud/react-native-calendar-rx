import React, { useEffect, useRef } from "react";
import { Animated, ViewStyle } from "react-native";

type SkeletonProps = {
  style?: ViewStyle;
};

export const Skeleton: React.FC<SkeletonProps> = ({ style }) => {
  const opacity = useRef(new Animated.Value(0.3)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(opacity, {
          toValue: 1,
          duration: 700,
          useNativeDriver: true,
        }),
        Animated.timing(opacity, {
          toValue: 0.3,
          duration: 700,
          useNativeDriver: true,
        }),
      ])
    );
    loop.start();
    return () => loop.stop();
  }, [opacity]);

  return (
    <Animated.View
      style={[
        {
          width: 30,
          height: 8,
          borderRadius: 4,
          backgroundColor: "#E0E0E0",
          marginTop: 3,
          opacity,
        },
        style,
      ]}
    />
  );
};
