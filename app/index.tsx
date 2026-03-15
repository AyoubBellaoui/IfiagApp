import { router } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.hellotext}>Hi Everyone</Text>
      <TouchableOpacity
      style={{ marginTop: 10, backgroundColor: "royalblue", padding: 10, borderRadius: 10}}
      onPress={() => router.push('/register')} >
      
      <Text style={{ color: "white" }}>Create an account</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "Red"
  },

  hellotext: {
    color: "black"
  },
})
