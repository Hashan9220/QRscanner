import { useRouter } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function Welcome() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to QR Scanner App</Text>
      <Button title="Go to Scanner" onPress={() => router.push("/scanner")} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 22, marginBottom: 20 },
});
