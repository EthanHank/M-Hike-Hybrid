import { StyleSheet, View } from "react-native";
import Colors from "../constants/Colors";

// A reusable wrapper component for screens to provide consistent padding and background color.

const ScreenWrapper = ({ children, style }) => {
  return <View style={[styles.container, style]}>{children}</View>;
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
    paddingHorizontal: 10,
  },
});

export default ScreenWrapper;
