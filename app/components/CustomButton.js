import { StyleSheet, Pressable, Animated } from "react-native";
import Colors from "../constants/Colors";
import { useRef } from "react";

// A reusable button component with a press animation.

const CustomButton = ({ onPress, children }) => {
  // Animated value for the button scale.
  const animatedValue = useRef(new Animated.Value(1)).current;

  // Shrinks the button on press.
  const handlePressIn = () => {
    Animated.spring(animatedValue, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  // Returns the button to its original size on release.
  const handlePressOut = () => {
    Animated.spring(animatedValue, {
      toValue: 1,
      friction: 3,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
    >
      <Animated.View
        style={[styles.button, { transform: [{ scale: animatedValue }] }]}
      >
        {children}
      </Animated.View>
    </Pressable>
  );
};

export default CustomButton;

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    minWidth: 150,
  },
  text: { color: Colors.white, fontWeight: "bold", fontSize: 16 },
});
