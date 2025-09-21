import { CameraView, useCameraPermissions } from "expo-camera";
import { useEffect, useState } from "react";
import { Alert, Button, StyleSheet, Text, View } from "react-native";

export default function Scanner() {
  const [permission, requestPermission] = useCameraPermissions();
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    if (!permission) {
      requestPermission();
    }
  }, []);

  if (!permission) {
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.container}>
        <Text style={{ textAlign: "center" }}>
          We need your permission to use the camera
        </Text>
        <Button onPress={requestPermission} title="Grant permission" />
      </View>
    );
  }

  const handleBarCodeScanned = async ({ data, type }) => {
    console.log('============================= sdasdasldk ============== ',data);
    console.log('============================= sdasdasldk ============== ',type);
    
    if (scanned) return;
    setScanned(true);

    Alert.alert("QR Code Scanned", `Type: ${type}\nData: ${data}`);

    try {
      // Example API call
      const response = await fetch(`https://ramadia.colomboexpo.com/api/invite/${data}`);
      const json = await response.json();
      console.log("API Response:", json);
      Alert.alert("API Response", JSON.stringify(json));
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "Failed to call API");
    }
  };

  return (
    <View style={styles.container}>
      <CameraView
        style={StyleSheet.absoluteFillObject}
        facing="back"
        onBarcodeScanned={scanned ? undefined : handleBarCodeScanned}
        barcodeScannerSettings={{
          barcodeTypes: ["qr"], // only scan QR codes
        }}
      />
      {scanned && (
        <Button title="Tap to Scan Again" onPress={() => setScanned(false)} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center" },
});
