import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { createStackNavigator } from '@react-navigation/stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import { Button, View, Text } from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import Toast from 'react-native-toast-message';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './src/screens/LoginScreen';
import DashboardScreen from './src/screens/DashboardScreen';
import TenantsScreen from './src/screens/TenantsScreen';
import PropertiesScreen from './src/screens/PropertiesScreen';
import PaymentsScreen from './src/screens/PaymentsScreen';
import SettingsScreen from './src/screens/SettingsScreen';
import AddTenantScreen from './src/screens/AddTenantScreen';
import { AuthContext } from './src/contexts/AuthContext';
import { StorageService } from './src/services/StorageService';

const Stack = createStackNavigator();
const Drawer = createDrawerNavigator();

// Custom Drawer Content Component
function CustomDrawerContent({ navigation }) {
  const { userData, logout } = React.useContext(AuthContext);
  
  return (
    <View style={{ flex: 1, paddingTop: 50, paddingHorizontal: 10 }}>
      <View style={{ padding: 20, marginBottom: 20, borderBottomWidth: 1, borderBottomColor: '#ccc' }}>
        <Text style={{ fontSize: 18, fontWeight: 'bold' }}>
          {userData?.username || 'User'}
        </Text>
        <Text style={{ fontSize: 14, color: '#666', marginTop: 5 }}>
          Role: {userData?.role || 'User'}
        </Text>
      </View>
      
      <DrawerItem 
        icon="view-dashboard" 
        label="Dashboard" 
        onPress={() => navigation.navigate('Dashboard')}
      />
      <DrawerItem 
        icon="account-group" 
        label="Tenants" 
        onPress={() => navigation.navigate('Tenants')}
      />
      <DrawerItem 
        icon="home" 
        label="Properties" 
        onPress={() => navigation.navigate('Properties')}
      />
      <DrawerItem 
        icon="cash" 
        label="Payments" 
        onPress={() => navigation.navigate('Payments')}
      />
      <DrawerItem 
        icon="cog" 
        label="Settings" 
        onPress={() => navigation.navigate('Settings')}
      />
      
      <View style={{ marginTop: 'auto', padding: 20, borderTopWidth: 1, borderTopColor: '#ccc' }}>
        <Button
          title="Logout"
          onPress={logout}
          color="red"
        />
      </View>
    </View>
  );
}

// Helper component for drawer items
function DrawerItem({ icon, label, onPress }) {
  return (
    <Button
      title={label}
      onPress={onPress}
      color="#333"
      style={{ marginVertical: 5 }}
    />
  );
}

// Main Drawer Navigator
function MainDrawer() {
  return (
    <Drawer.Navigator 
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        drawerStyle: {
          width: 300,
        },
      }}
    >
      <Drawer.Screen 
        name="Dashboard" 
        component={DashboardScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="view-dashboard" color={color} size={size} />
          )
        }}
      />
      <Drawer.Screen 
        name="Tenants" 
        component={TenantsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="account-group" color={color} size={size} />
          )
        }}
      />
      <Drawer.Screen 
        name="Properties" 
        component={PropertiesScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="home" color={color} size={size} />
          )
        }}
      />
      <Drawer.Screen 
        name="Payments" 
        component={PaymentsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="cash" color={color} size={size} />
          )
        }}
      />
      <Drawer.Screen 
        name="Settings" 
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color, size }) => (
            <Icon name="cog" color={color} size={size} />
          )
        }}
      />
    </Drawer.Navigator>
  );
}

// Main App Component
export default function App() {
  const [userRole, setUserRole] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userData, setUserData] = useState(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const savedRole = await AsyncStorage.getItem('userRole');
      const savedUserData = await AsyncStorage.getItem('userData');
      
      if (savedRole) {
        setUserRole(savedRole);
      }
      
      if (savedUserData) {
        setUserData(JSON.parse(savedUserData));
      }
      
      // Initialize sample data if first time
      const hasData = await AsyncStorage.getItem('eagle_properties');
      if (!hasData) {
        await StorageService.initializeSampleData();
      }
    } catch (error) {
      console.error('Auth check error:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (username, password, role) => {
    try {
      // For demo - replace with actual API call
      const userData = {
        username,
        role,
        loginTime: new Date().toISOString()
      };
      
      await AsyncStorage.setItem('userRole', role);
      await AsyncStorage.setItem('userData', JSON.stringify(userData));
      
      setUserRole(role);
      setUserData(userData);
      
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = async () => {
    await AsyncStorage.removeItem('userRole');
    await AsyncStorage.removeItem('userData');
    setUserRole(null);
    setUserData(null);
  };

  if (isLoading) {
    return null; // Or you can return a loading screen component
  }

  return (
    <SafeAreaProvider>
      <PaperProvider>
        <AuthContext.Provider value={{
          userRole,
          userData,
          login,
          logout,
          setUserRole
        }}>
          <NavigationContainer>
            <Stack.Navigator>
              {userRole ? (
                // User is logged in - show drawer navigator with tenant modal stack
                <>
                  <Stack.Screen 
                    name="MainDrawer" 
                    component={MainDrawer}
                    options={{ headerShown: false }}
                  />
                  <Stack.Screen 
                    name="AddTenant" 
                    component={AddTenantScreen}
                    options={{ 
                      title: 'Add Tenant',
                      headerStyle: {
                        backgroundColor: '#2563eb',
                      },
                      headerTintColor: '#fff',
                      headerTitleStyle: {
                        fontWeight: 'bold',
                      },
                    }}
                  />
                </>
              ) : (
                // User is not logged in
                <Stack.Screen 
                  name="Login" 
                  component={LoginScreen}
                  options={{ headerShown: false }}
                />
              )}
            </Stack.Navigator>
          </NavigationContainer>
          <Toast />
        </AuthContext.Provider>
      </PaperProvider>
    </SafeAreaProvider>
  );
}