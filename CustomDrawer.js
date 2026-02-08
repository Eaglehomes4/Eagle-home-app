import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Image,
} from 'react-native';
import {
  DrawerContentScrollView,
  DrawerItemList,
} from '@react-navigation/drawer';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { AuthContext } from '../contexts/AuthContext';

const CustomDrawer = (props) => {
  const { userRole, logout } = useContext(AuthContext);

  const handleLogout = () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          onPress: () => {
            logout();
            props.navigation.reset({
              index: 0,
              routes: [{ name: 'Login' }],
            });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <DrawerContentScrollView {...props}>
        {/* Header */}
        <View style={styles.header}>
          <View style={styles.logoContainer}>
            <Icon name="home" size={32} color="#2563eb" />
          </View>
          <Text style={styles.companyName}>EAGLE HOMES</Text>
          <Text style={styles.userRole}>
            {userRole === 'owner' ? 'Owner' : 'Secretary'}
          </Text>
        </View>

        {/* Main Menu */}
        <Text style={styles.menuSection}>MAIN MENU</Text>
        <DrawerItemList {...props} />

        {/* Role Selector */}
        <View style={styles.roleSelector}>
          <Text style={styles.roleLabel}>Current Role</Text>
          <View style={styles.roleButtons}>
            <TouchableOpacity
              style={[
                styles.roleButton,
                userRole === 'owner' && styles.roleButtonActive,
              ]}
              onPress={() => setUserRole('owner')}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  userRole === 'owner' && styles.roleButtonTextActive,
                ]}
              >
                Owner
              </Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.roleButton,
                userRole === 'secretary' && styles.roleButtonActive,
              ]}
              onPress={() => setUserRole('secretary')}
            >
              <Text
                style={[
                  styles.roleButtonText,
                  userRole === 'secretary' && styles.roleButtonTextActive,
                ]}
              >
                Secretary
              </Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.roleHint}>
            {userRole === 'owner' ? 'Full edit permissions' : 'Read-only mode'}
          </Text>
        </View>
      </DrawerContentScrollView>

      {/* Footer */}
      <View style={styles.footer}>
        <View style={styles.userInfo}>
          <View style={styles.userAvatar}>
            <Icon name="account" size={24} color="#2563eb" />
          </View>
          <View>
            <Text style={styles.userName}>
              {userRole === 'owner' ? 'Owner' : 'Secretary'}
            </Text>
            <Text style={styles.userStatus}>Logged In</Text>
          </View>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Icon name="logout" size={20} color="#ef4444" />
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e2e8f0',
    alignItems: 'center',
  },
  logoContainer: {
    backgroundColor: '#dbeafe',
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  companyName: {
    fontSize: 18,
    fontWeight: '900',
    color: '#1e293b',
    textTransform: 'uppercase',
  },
  userRole: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  menuSection: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94a3b8',
    textTransform: 'uppercase',
    letterSpacing: 1,
    paddingHorizontal: 20,
    marginTop: 20,
    marginBottom: 10,
  },
  roleSelector: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    marginTop: 20,
  },
  roleLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#94a3b8',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  roleButtons: {
    flexDirection: 'row',
    backgroundColor: '#f1f5f9',
    borderRadius: 8,
    padding: 4,
  },
  roleButton: {
    flex: 1,
    paddingVertical: 8,
    borderRadius: 6,
    alignItems: 'center',
  },
  roleButtonActive: {
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  roleButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#64748b',
  },
  roleButtonTextActive: {
    color: '#2563eb',
  },
  roleHint: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 8,
  },
  footer: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
  },
  userInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  userAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#dbeafe',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  userName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  userStatus: {
    fontSize: 12,
    color: '#64748b',
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: '#fecaca',
    borderRadius: 8,
    backgroundColor: '#fef2f2',
  },
  logoutText: {
    color: '#ef4444',
    fontWeight: 'bold',
    marginLeft: 8,
  },
});

export default CustomDrawer;