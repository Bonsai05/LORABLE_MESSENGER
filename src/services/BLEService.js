import { BleManager } from 'react-native-ble-plx';
import { useStore } from '../store/useStore';

// Create a singleton manager
const manager = new BleManager();

export const BLEService = {
  initialize: () => {
    console.log("Nordic BLE Engine Initialized");
    
    // Monitors the radio state
    manager.onStateChange((state) => {
      if (state === 'PoweredOn') {
        console.log("Hardware: Bluetooth is ON and Scanning-Ready");
      }
    }, true);
  },

  scan: async () => {
    const store = useStore.getState();
    store.clearDiscoveredNodes();
    store.setScanning(true);

    console.log("--- INITIATING NORDIC SCAN ---");

    // Scan for all devices (null), with specific options to avoid duplicates
    manager.startDeviceScan(null, { allowDuplicates: false }, (error, device) => {
      if (error) {
        console.error("Nordic Hardware Error:", error);
        store.setScanning(false);
        return;
      }

      if (device) {
        // This log will show EVERY Bluetooth device in your room (TVs, Watches, etc.)
        console.log(`Spotted: [${device.id}] Name: ${device.name || 'Unnamed'}`);

        store.addDiscoveredNode({
          id: device.id,
          name: device.name || "Unknown Device",
          rssi: device.rssi,
        });
      }
    });

    // Auto-stop after 5 seconds to save battery
    setTimeout(() => {
      manager.stopDeviceScan();
      console.log("--- SCAN COMPLETE ---");
      store.setScanning(false);
    }, 5000);
  },

  connect: async (id) => {
    try {
      console.log("Establishing Tactical Link...");
      const device = await manager.connectToDevice(id);
      await device.discoverAllServicesAndCharacteristics();
      console.log("Link Secured!");
      return device;
    } catch (e) {
      console.error("Link Failure:", e);
      throw e;
    }
  }
};