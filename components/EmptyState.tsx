import { StyleSheet, View, Text } from "react-native";

export default function EmptyState() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>No tasks</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingTop: 40,
  },
  title: {
    fontSize: 20,
    opacity: 0.55,
    marginBottom: 8,
    color: "#f9f9f9",
  },
  subtitle: {
    color: "#f9f9f9",
    opacity: 0.7,
  },
});
