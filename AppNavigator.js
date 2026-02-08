import React, { useContext } from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createDrawerNavigator } from '@react-navigation/drawer';
import { AuthContext } from '../contexts/AuthContext';

// Screens
import LoginScreen from '../screens/LoginScreen';
import DashboardScreen from '../screens/DashboardScreen';
import TenantsScreen from '../screens/TenantsScreen';
import PropertiesScreen from '../screens/PropertiesScreen';
import PaymentsScreen from '../screens/PaymentsScreen';
import UtilitiesScreen from '../screens/UtilitiesScreen';
import ReportsScreen from '../screens/ReportsScreen';
import StatementScreen from '../screens/StatementScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import CustomDrawer from '../components/CustomDrawer';

const Stack = createNativeStackNavigator();
const Drawer = createDrawerNavigator();

const MainDrawer = () => {
  const { userRole } = useContext(AuthContext);

  return (
    <Drawer.Navigator
      drawerContent={(props) => <CustomDrawer {...props} />}
      screenOptions={{
        headerShown: false,
        drawerActiveBackgroundColor: '#dbeafe',
        drawerActiveTintColor: '#2563eb',
        drawerInactiveTintColor: '#64748b',
        drawerLabelStyle: {
          marginLeft: -20,
          fontSize: 14,
          fontWeight: '600',
        },
      }}
    >
      <Drawer.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="view-dashboard" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Tenants"
        component={TenantsScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="account-group" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Properties"
        component={PropertiesScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="office-building" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Payments"
        component={PaymentsScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="bank-transfer" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Utilities"
        component={UtilitiesScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="water" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Reports"
        component={ReportsScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="chart-bar" size={24} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="Statement"
        component={StatementScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="file-document" size={24} color={color} />
          ),
        }}
      />
      {userRole === 'owner' && (
        <Drawer.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{
            drawerIcon: ({ color }) => (
              <Icon name="bell" size={24} color={color} />
            ),
          }}
        />
      )}
      <Drawer.Screen
        name="Settings"
        component={SettingsScreen}
        options={{
          drawerIcon: ({ color }) => (
            <Icon name="cog" size={24} color={color} />
          ),
        }}
      />
    </Drawer.Navigator>
  );
};

const AppNavigator = () => {
  const { userRole } = useContext(AuthContext);

  return (
    <Stack.Navigator>
      {!userRole ? (
        <Stack.Screen
          name="Login"
          component={LoginScreen}
          options={{ headerShown: false }}
        />
      ) : (
        <Stack.Screen
          name="Main"
          component={MainDrawer}
          options={{ headerShown: false }}
        />
      )}
    </Stack.Navigator>
  );
};

export default AppNavigator;