import AsyncStorage from '@react-native-async-storage/async-storage';

class StorageService {
  static async initializeSampleData() {
    const sampleProperties = {
      "ROSALIA HOUSE": [
        {
          unit: "1",
          name: "Paul Murimi",
          rent: 3000,
          deposit: 3000,
          arrears: 0,
          phone: "0712345678",
          phone2: "",
          status: "occupied",
          entryDate: "2025-01-01",
          notes: "",
          overpayment_balance: 0,
          utilities: { water: 0, garbage: 200, penalty: 0 },
          paymentHistory: []
        },
        {
          unit: "2",
          name: "Jane Mwangi",
          rent: 1500,
          deposit: 1500,
          arrears: 500,
          phone: "0723456789",
          phone2: "",
          status: "occupied",
          entryDate: "2025-01-01",
          notes: "",
          overpayment_balance: 0,
          utilities: { water: 100, garbage: 200, penalty: 0 },
          paymentHistory: []
        }
      ]
    };

    const samplePayments = [
      {
        id: 1,
        reference: 'UAMKG4',
        house_id: 'ROSALIA HOUSE-1',
        tenant: 'Paul Murimi',
        amount: 3000,
        method: 'M-Pesa',
        status: 'Processed',
        date: new Date().toISOString().slice(0, 10),
        time: '14:30',
        deductions_json: JSON.stringify({ water: 0, garbage: 200, rent: 2800 }),
        overpayment_balance: 0
      },
      {
        id: 2,
        reference: 'RXB5T9',
        house_id: null,
        tenant: null,
        amount: 2000,
        method: 'Co-op Bank',
        status: 'Unidentified',
        date: new Date().toISOString().slice(0, 10),
        time: '15:45',
        deductions_json: '{}',
        overpayment_balance: 0
      }
    ];

    const sampleSettings = {
      companyName: 'Eagle Homes',
      waterRate: 100,
      penaltyPercentage: 5,
      garbageFee: 200,
      commissionRate: 10
    };

    await AsyncStorage.setItem('eagle_properties', JSON.stringify(sampleProperties));
    await AsyncStorage.setItem('eagle_payments', JSON.stringify(samplePayments));
    await AsyncStorage.setItem('eagle_settings', JSON.stringify(sampleSettings));
    await AsyncStorage.setItem('eagle_notifications', JSON.stringify([]));
    await AsyncStorage.setItem('eagle_statement_data', JSON.stringify([]));
    await AsyncStorage.setItem('eagle_expenses', JSON.stringify([]));
  }

  static async getProperties() {
    try {
      const data = await AsyncStorage.getItem('eagle_properties');
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Error getting properties:', error);
      return {};
    }
  }

  static async saveProperties(properties) {
    try {
      await AsyncStorage.setItem('eagle_properties', JSON.stringify(properties));
      return true;
    } catch (error) {
      console.error('Error saving properties:', error);
      return false;
    }
  }

  static async getPayments() {
    try {
      const data = await AsyncStorage.getItem('eagle_payments');
      return data ? JSON.parse(data) : [];
    } catch (error) {
      console.error('Error getting payments:', error);
      return [];
    }
  }

  static async savePayments(payments) {
    try {
      await AsyncStorage.setItem('eagle_payments', JSON.stringify(payments));
      return true;
    } catch (error) {
      console.error('Error saving payments:', error);
      return false;
    }
  }

  static async getSettings() {
    try {
      const data = await AsyncStorage.getItem('eagle_settings');
      return data ? JSON.parse(data) : {};
    } catch (error) {
      console.error('Error getting settings:', error);
      return {};
    }
  }

  static async saveSettings(settings) {
    try {
      await AsyncStorage.setItem('eagle_settings', JSON.stringify(settings));
      return true;
    } catch (error) {
      console.error('Error saving settings:', error);
      return false;
    }
  }

  static async rolloverMonth() {
    try {
      const properties = await this.getProperties();
      const settings = await this.getSettings();
      
      Object.values(properties).forEach(property => {
        property.forEach(tenant => {
          // Reset utilities for new month
          tenant.utilities = { 
            water: 0, 
            garbage: settings.garbageFee || 200, 
            penalty: 0 
          };
          // Arrears carry forward automatically
          // Overpayment balance persists
        });
      });
      
      await this.saveProperties(properties);
      return true;
    } catch (error) {
      console.error('Error rolling over month:', error);
      return false;
    }
  }

  static async backupData() {
    try {
      const backup = {
        properties: await this.getProperties(),
        payments: await this.getPayments(),
        settings: await this.getSettings(),
        timestamp: new Date().toISOString()
      };
      
      // For mobile, we'll save to local storage
      // In production, you might want to upload to cloud storage
      await AsyncStorage.setItem('eagle_backup', JSON.stringify(backup));
      
      // Also share as downloadable file
      return backup;
    } catch (error) {
      console.error('Backup error:', error);
      return null;
    }
  }

  static async restoreData(backup) {
    try {
      await AsyncStorage.setItem('eagle_properties', JSON.stringify(backup.properties));
      await AsyncStorage.setItem('eagle_payments', JSON.stringify(backup.payments));
      await AsyncStorage.setItem('eagle_settings', JSON.stringify(backup.settings));
      return true;
    } catch (error) {
      console.error('Restore error:', error);
      return false;
    }
  }

  static async clearAllData() {
    try {
      const keys = [
        'eagle_properties',
        'eagle_payments',
        'eagle_settings',
        'eagle_notifications',
        'eagle_statement_data',
        'eagle_expenses',
        'eagle_backup'
      ];
      
      await AsyncStorage.multiRemove(keys);
      return true;
    } catch (error) {
      console.error('Clear data error:', error);
      return false;
    }
  }
}

export { StorageService };