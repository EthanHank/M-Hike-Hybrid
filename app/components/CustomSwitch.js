import React from "react";
import { TouchableOpacity, StyleSheet, Animated } from "react-native";
import Colors from "../constants/Colors";

// A reusable, animated switch component.

const CustomSwitch = ({ value, onValueChange }) => {
  // Animated value for the switch's position and color.
  const animatedValue = React.useRef(new Animated.Value(value ? 1 : 0)).current;

  // Animates the switch to the new value.
  const moveSwitch = () => {
    const toValue = value ? 0 : 1;
    Animated.timing(animatedValue, {
      toValue,
      duration: 200,
      useNativeDriver: true,
    }).start();
    onValueChange(!value);
  };

  // Interpolates the position of the switch's thumb.
  const translateX = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [2, 22],
  });

  // Interpolates the background color of the switch.
  const backgroundColor = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: [Colors.border, Colors.primary],
  });

  return (
    <TouchableOpacity onPress={moveSwitch}>
      <Animated.View style={[styles.container, { backgroundColor }]}>
        <Animated.View
          style={[styles.thumb, { transform: [{ translateX }] }]}
        />
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 50,
    height: 30,
    borderRadius: 15,
    justifyContent: "center",
  },
  thumb: {
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: Colors.white,
  },
});

export default CustomSwitch;
