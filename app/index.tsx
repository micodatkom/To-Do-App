import { StyleSheet, Text, View, TouchableOpacity } from "react-native";
import { useRouter } from "expo-router";

export default function MenuScreen() {
  const router = useRouter();

  return (
    <View style={styles.page}>
     
        <Text style={styles.title}>TO-DO  APP</Text>
       

        <TouchableOpacity
          onPress={() => router.push("/tasks")}
          style={styles.button}
        >
          <Text style={styles.buttonText}> TAP TO ENTER </Text>
        </TouchableOpacity>
      </View>

  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#000000",
    paddingHorizontal: 16,
    paddingTop: 64,
    alignItems: "center",
    justifyContent: "center",
  },
 
  title: {
    fontSize: 34,
    fontWeight: "800",
    textAlign: "center",
    color: "#ffffff",
    marginBottom: 16,
  },
  
  button: {
    alignSelf: "center",
    borderRadius: 32,
    backgroundColor: "#261d81",
    paddingVertical: 16,
    paddingHorizontal: 32,
    shadowColor: "#546188",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 3 },
    elevation: 5,
  },
  buttonText: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    textAlign: "center",
  },
});
