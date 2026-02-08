import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const DashboardScreen = ({ navigation }) => {
  const stats = [
    { title: 'Total Revenue', value: 'Ksh 245,000', icon: 'cash', color: '#2563eb', change: '+12%' },
    { title: 'Occupancy Rate', value: '85%', icon: 'chart-line', color: '#10b981', change: '+5%' },
    { title: 'Pending Payments', value: 'Ksh 45,000', icon: 'clock', color: '#f59e0b', change: '-8%' },
    { title: 'Properties', value: '4', icon: 'office-building', color: '#8b5cf6', change: '+1' },
  ];

  const recentActivities = [
    { id: '1', title: 'Payment Received', description: 'John Kamau paid Ksh 5,000', time: '2 hours ago', icon: 'cash-check', color: '#10b981' },
    { id: '2', title: 'New Tenant', description: 'Mary Wanjiku added to Rosalia House', time: '1 day ago', icon: 'account-plus', color: '#3b82f6' },
    { id: '3', title: 'Payment Due', description: '3 tenants have overdue payments', time: '2 days ago', icon: 'alert-circle', color: '#ef4444' },
    { id: '4', title: 'Maintenance', description: 'Plumbing repair at Green House', time: '3 days ago', icon: 'toolbox', color: '#f59e0b' },
  ];

  return (
    <ScrollView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back!</Text>
          <Text style={styles.date}>Monday, January 15, 2024</Text>
        </View>
        <TouchableOpacity style={styles.notificationButton}>
          <Icon name="bell" size={24} color="#64748b" />
          <View style={styles.notificationBadge}>
            <Text style={styles.badgeText}>3</Text>
          </View>
        </TouchableOpacity>
      </View>

      {/* Stats Grid */}
      <View style={styles.statsGrid}>
        {stats.map((stat, index) => (
          <View key={index} style={styles.statCard}>
            <View style={[styles.statIcon, { backgroundColor: stat.color + '20' }]}>
              <Icon name={stat.icon} size={24} color={stat.color} />
            </View>
            <Text style={styles.statValue}>{stat.value}</Text>
            <Text style={styles.statTitle}>{stat.title}</Text>
            <View style={styles.statChange}>
              <Icon 
                name={stat.change.includes('+') ? 'arrow-up' : 'arrow-down'} 
                size={12} 
                color={stat.change.includes('+') ? '#10b981' : '#ef4444'} 
              />
              <Text style={[
                styles.changeText, 
                { color: stat.change.includes('+') ? '#10b981' : '#ef4444' }
              ]}>
                {stat.change}
              </Text>
            </View>
          </View>
        ))}
      </View>

      {/* Quick Actions */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        <View style={styles.actionsGrid}>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Payments')}>
            <View style={[styles.actionIcon, { backgroundColor: '#dbeafe' }]}>
              <Icon name="plus-circle" size={28} color="#2563eb" />
            </View>
            <Text style={styles.actionText}>Record Payment</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Tenants')}>
            <View style={[styles.actionIcon, { backgroundColor: '#dcfce7' }]}>
              <Icon name="account-plus" size={28} color="#10b981" />
            </View>
            <Text style={styles.actionText}>Add Tenant</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={() => navigation.navigate('Properties')}>
            <View style={[styles.actionIcon, { backgroundColor: '#f3e8ff' }]}>
              <Icon name="home-plus" size={28} color="#8b5cf6" />
            </View>
            <Text style={styles.actionText}>Add Property</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton}>
            <View style={[styles.actionIcon, { backgroundColor: '#fef3c7' }]}>
              <Icon name="file-document" size={28} color="#d97706" />
            </View>
            <Text style={styles.actionText}>Generate Report</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Recent Activity */}
      <View style={styles.section}>
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          <TouchableOpacity>
            <Text style={styles.viewAll}>View All</Text>
          </TouchableOpacity>
        </View>
        {recentActivities.map((activity) => (
          <View key={activity.id} style={styles.activityCard}>
            <View style={[styles.activityIcon, { backgroundColor: activity.color + '20' }]}>
              <Icon name={activity.icon} size={20} color={activity.color} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>{activity.title}</Text>
              <Text style={styles.activityDescription}>{activity.description}</Text>
            </View>
            <Text style={styles.activityTime}>{activity.time}</Text>
          </View>
        ))}
      </View>

      {/* Properties Summary */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Properties Summary</Text>
        <View style={styles.propertiesSummary}>
          <View style={styles.propertySummaryItem}>
            <Text style={styles.propertyName}>Rosalia House</Text>
            <Text style={styles.propertyStats}>10/12 occupied • Ksh 65,000</Text>
          </View>
          <View style={styles.propertySummaryItem}>
            <Text style={styles.propertyName}>Green House</Text>
            <Text style={styles.propertyStats}>6/8 occupied • Ksh 45,000</Text>
          </View>
          <View style={styles.propertySummaryItem}>
            <Text style={styles.propertyName}>Sunrise Apartments</Text>
            <Text style={styles.propertyStats}>12/15 occupied • Ksh 85,000</Text>
          </View>
        </View>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    backgroundColor: 'white',
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  date: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 4,
  },
  notificationButton: {
    position: 'relative',
    padding: 10,
  },
  notificationBadge: {
    position: 'absolute',
    top: 5,
    right: 5,
    backgroundColor: '#ef4444',
    width: 18,
    height: 18,
    borderRadius: 9,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    padding: 10,
  },
  statCard: {
    width: '47%',
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    margin: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  statValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  statTitle: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  statChange: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  changeText: {
    fontSize: 12,
    fontWeight: '600',
    marginLeft: 4,
  },
  section: {
    backgroundColor: 'white',
    marginHorizontal: 10,
    marginTop: 10,
    borderRadius: 12,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  viewAll: {
    color: '#2563eb',
    fontSize: 14,
    fontWeight: '600',
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  actionButton: {
    width: '48%',
    alignItems: 'center',
    padding: 15,
    marginBottom: 10,
  },
  actionIcon: {
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    fontSize: 14,
    color: '#1e293b',
    textAlign: 'center',
  },
  activityCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  activityIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 15,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1e293b',
  },
  activityDescription: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 2,
  },
  activityTime: {
    fontSize: 12,
    color: '#94a3b8',
  },
  propertiesSummary: {
    marginTop: 10,
  },
  propertySummaryItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f1f5f9',
  },
  propertyName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1e293b',
  },
  propertyStats: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
});

export default DashboardScreen;