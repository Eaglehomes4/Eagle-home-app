import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  TextInput,
  Alert,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const SettingsScreen = ({ navigation }) => {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [autoSync, setAutoSync] = useState(true);
  const [smsReminders, setSmsReminders] = useState(true);
  const [companyName, setCompanyName] = useState('Eagle Homes Agencies');
  const [commissionRate, setCommissionRate] = useState('10');

  const handleBackup = () => {
    Alert.alert(
      'Backup Data',
      'This will create a backup of all your data.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Backup Now', onPress: () => {
          Alert.alert('Success', 'Backup created successfully!');
        }}
      ]
    );
  };

  const handleClearData = () => {
    Alert.alert(
      'Clear All Data',
      'WARNING: This will delete ALL data. Are you sure?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Clear Data', 
          style: 'destructive',
          onPress: () => {
            Alert.alert('Data Cleared', 'All data has been cleared.');
          }
        }
      ]
    );
  };

  const settingsSections = [
    {
      title: 'COMPANY SETTINGS',
      items: [
        {
          icon: 'office-building',
          label: 'Company Name',
          component: (
            <TextInput
              style={styles.textInput}
              value={companyName}
              onChangeText={setCompanyName}
              placeholder="Enter company name"
            />
          ),
        },
        {
          icon: 'percent',
          label: 'Commission Rate (%)',
          component: (
            <TextInput
              style={styles.textInput}
              value={commissionRate}
              onChangeText={setCommissionRate}
              placeholder="10"
              keyboardType="numeric"
            />
          ),
        },
      ],
    },
    {
      title: 'NOTIFICATION SETTINGS',
      items: [
        {
          icon: 'bell',
          label: 'Push Notifications',
          component: (
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={notifications ? '#2563eb' : '#f4f3f4'}
            />
          ),
        },
        {
          icon: 'message-text',
          label: 'SMS Reminders',
          component: (
            <Switch
              value={smsReminders}
              onValueChange={setSmsReminders}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={smsReminders ? '#2563eb' : '#f4f3f4'}
            />
          ),
        },
      ],
    },
    {
      title: 'SYSTEM SETTINGS',
      items: [
        {
          icon: 'theme-light-dark',
          label: 'Dark Mode',
          component: (
            <Switch
              value={darkMode}
              onValueChange={setDarkMode}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={darkMode ? '#2563eb' : '#f4f3f4'}
            />
          ),
        },
        {
          icon: 'sync',
          label: 'Auto Sync',
          component: (
            <Switch
              value={autoSync}
              onValueChange={setAutoSync}
              trackColor={{ false: '#767577', true: '#81b0ff' }}
              thumbColor={autoSync ? '#2563eb' : '#f4f3f4'}
            />
          ),
        },
      ],
    },
  ];

  const actionButtons = [
    { icon: 'backup-restore', label: 'Backup Data', color: '#10b981', onPress: handleBackup },
    { icon: 'download', label: 'Export Data', color: '#3b82f6', onPress: () => {} },
    { icon: 'trash-can', label: 'Clear Data', color: '#ef4444', onPress: handleClearData },
    { icon: 'information', label: 'About App', color: '#8b5cf6', onPress: () => {} },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Configure your preferences</Text>
      </View>

      {/* User Profile */}
      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Icon name="account" size={40} color="#2563eb" />
        </View>
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>System Administrator</Text>
          <Text style={styles.profileRole}>Owner</Text>
        </View>
        <TouchableOpacity style={styles.editProfile}>
          <Icon name="pencil" size={20} color="#64748b" />
        </TouchableOpacity>
      </View>

      {/* Settings Sections */}
      {settingsSections.map((section, sectionIndex) => (
        <View key={sectionIndex} style={styles.section}>
          <Text style={styles.sectionTitle}>{section.title}</Text>
          {section.items.map((item, itemIndex) => (
            <View key={itemIndex} style={styles.settingItem}>
              <View style={styles.settingLeft}>
                <Icon name={item.icon} size={24} color="#64748b" style={styles.settingIcon} />
                <Text style={styles.settingLabel}>{item.label}</Text>
              </View>
              {item.component}
            </View>
          ))}
        </View>
      ))}

      {/* Action Buttons */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ACTIONS</Text>
        <View style={styles.actionGrid}>
          {actionButtons.map((action, index) => (
            <TouchableOpacity
              key={index}
              style={[styles.actionButton, { backgroundColor: action.color + '20' }]}
              onPress={action.onPress}
            >
              <Icon name={action.icon} size={24} color={action.color} />
              <Text style={[styles.actionText, { color: action.color }]}>
                {action.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* App Info */}
      <View style={styles.appInfo}>
        <Text style={styles.appName}>Eagle Homes Property Management</Text>
        <Text style={styles.appVersion}>Version 2.0.0</Text>
        <Text style={styles.appCopyright}>© 2024 Eagle Homes Agencies</Text>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8fafc',
  },
  header: {
    padding: 20,
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  profileCard: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileInfo: {
    flex: 1,
    marginLeft: 15,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  profileRole: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  editProfile: {
    padding: 10,
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginBottom: 20,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 15,
  },
  settingItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  settingLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  settingIcon: {
    marginRight: 15,
  },
  settingLabel: {
    fontSize: 16,
    color: '#1e293b',
    flex: 1,
  },
  textInput: {
    borderWidth: 1,
    borderColor: '#e2e8f0',
    borderRadius: 8,
    padding: 8,
    width: 120,
    textAlign: 'center',
  },
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    padding: 20,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    marginTop: 8,
    fontSize: 14,
    fontWeight: '600',
  },
  appInfo: {
    alignItems: 'center',
    padding: 30,
  },
  appName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
    marginBottom: 8,
  },
  appVersion: {
    fontSize: 14,
    color: '#64748b',
    marginBottom: 4,
  },
  appCopyright: {
    fontSize: 12,
    color: '#94a3b8',
  },
});

export default SettingsScreen;