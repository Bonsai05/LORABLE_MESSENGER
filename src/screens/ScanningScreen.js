import React, { useEffect } from 'react';
import { 
  View, 
  Text, 
  FlatList, 
  TouchableOpacity, 
  StyleSheet, 
  ActivityIndicator, 
  PermissionsAndroid, 
  Platform,
  Alert 
} from 'react-native';
import { useStore } from '../store/useStore';
import { BLEService } from '../services/BLEService';
import { Colors } from '../theme/color'; // Ensure this matches your filename!

export default function ScanningScreen({ navigation }) {
  const { isScanning, discoveredNodes, setConnected } = useStore();

  useEffect(() => {
    const requestPermissions = async () => {
      if (Platform.OS === 'android') {
        try {
          console.log("--- STARTING SEQUENTIAL PERMISSION CHECK ---");
          
          // 1. Location (Needed for scanning)
          const loc = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
          );
          console.log("Location Permission Status:", loc);

          // 2. Bluetooth Scan
          const scan = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_SCAN
          );
          console.log("Scan Permission Status:", scan);

          // 3. Bluetooth Connect
          const connect = await PermissionsAndroid.request(
            PermissionsAndroid.PERMISSIONS.BLUETOOTH_CONNECT
          );
          console.log("Connect Permission Status:", connect);

          if (loc === 'granted' && scan === 'granted' && connect === 'granted') {
            console.log("SUCCESS: All hardware permissions active.");
            BLEService.initialize();
          } else {
            console.warn("WARNING: Some permissions were denied.");
            Alert.alert(
              "Permissions Needed",
              "Bluetooth and Location permissions are required to scan for LoRa nodes. Please enable them in App Settings."
            );
          }
        } catch (err) {
          console.error("Critical Permission Error:", err);
        }
      } else {
        BLEService.initialize();
      }
    };

    requestPermissions();
  }, []);

  const handleScanPress = () => {
    console.log("Manual scan trigger...");
    BLEService.scan();
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>LoRa<Text style={{color: Colors.primary}}>BLE</Text></Text>
        <Text style={styles.subtitle}>NETWORK DISCOVERY</Text>
      </View>
      
      <TouchableOpacity 
        style={[styles.btn, isScanning && { opacity: 0.6 }]} 
        onPress={handleScanPress}
        disabled={isScanning}
      >
        {isScanning ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.btnText}>SCAN FOR NODES</Text>
        )}
      </TouchableOpacity>

      <FlatList
        data={discoveredNodes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity 
            style={styles.card} 
            onPress={async () => {
              try {
                await BLEService.connect(item.id);
                setConnected(true);
                navigation.navigate('Chat', { nodeId: item.id, name: item.name || 'LoRa Node' });
              } catch (e) {
                Alert.alert("Link Error", "Could not connect to this node.");
              }
            }}
          >
            <View>
              <Text style={styles.name}>{item.name || "Unnamed Device"}</Text>
              <Text style={styles.idText}>{item.id}</Text>
            </View>
            <Text style={styles.rssi}>{item.rssi} dBm</Text>
          </TouchableOpacity>
        )}
        ListEmptyComponent={
          !isScanning && (
            <Text style={styles.emptyText}>No devices found. Ensure your LoRa node is powered and broadcasting.</Text>
          )
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: Colors.background, padding: 20, paddingTop: 60 },
  header: { marginBottom: 30, alignItems: 'center' },
  title: { fontSize: 32, fontWeight: '800', color: '#fff' },
  subtitle: { color: Colors.textMuted, fontSize: 10, letterSpacing: 2, fontWeight: 'bold' },
  btn: { backgroundColor: Colors.primary, padding: 18, borderRadius: 16, alignItems: 'center', marginBottom: 20 },
  btnText: { color: '#fff', fontWeight: 'bold', letterSpacing: 1 },
  card: { 
    backgroundColor: Colors.card, 
    padding: 18, 
    borderRadius: 14, 
    marginBottom: 12, 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border
  },
  name: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  idText: { color: Colors.textMuted, fontSize: 10, marginTop: 2 },
  rssi: { color: Colors.success, fontWeight: 'bold' },
  emptyText: { color: Colors.textMuted, textAlign: 'center', marginTop: 50, fontSize: 13 }
});