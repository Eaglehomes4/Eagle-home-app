import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';
import { StorageService } from '../services/StorageService';

const TenantsScreen = ({ navigation }) => {
  const [tenants, setTenants] = useState([]);
  const [search, setSearch] = useState('');

  // Load tenants on screen focus
  useEffect(() => {
    loadTenants();
    
    // Reload when screen comes back into focus
    const unsubscribe = navigation.addListener('focus', () => {
      loadTenants();
    });
    
    return unsubscribe;
  }, [navigation]);

  const loadTenants = async () => {
    try {
      const data = await StorageService.getTenants();
      setTenants(data);
    } catch (error) {
      console.error('Error loading tenants:', error);
    }
  };

  const handleAddTenant = () => {
    navigation.navigate('AddTenant');
  };

  const filteredTenants = tenants.filter(tenant =>
    tenant.name.toLowerCase().includes(search.toLowerCase()) ||
    tenant.property.toLowerCase().includes(search.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'Paid': return '#10b981';
      case 'Overdue': return '#ef4444';
      case 'Pending': return '#f59e0b';
      default: return '#64748b';
    }
  };

  const getStatusCount = (status) => {
    return tenants.filter(t => t.status === status).length;
  };

  const renderTenant = ({ item }) => (
    <TouchableOpacity 
      style={styles.tenantCard}
      onPress={() => navigation.navigate('TenantDetail', { tenantId: item.id })}
    >
      <View style={styles.tenantHeader}>
        <View>
          <Text style={styles.tenantName}>{item.name}</Text>
          <Text style={styles.tenantDetails}>{item.property} • Unit {item.unit}</Text>
        </View>
        <View style={[
          styles.statusBadge,
          { backgroundColor: getStatusColor(item.status) }
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>
      <View style={styles.tenantInfo}>
        <View style={styles.infoItem}>
          <Icon name="cash" size={16} color="#64748b" />
          <Text style={styles.infoText}>Ksh {item.rent?.toLocaleString() || '0'}</Text>
        </View>
        <View style={styles.infoItem}>
          <Icon name="phone" size={16} color="#64748b" />
          <Text style={styles.infoText}>{item.phone || 'No phone'}</Text>
        </View>
        <View style={styles.infoItem}>
          <Icon name="calendar" size={16} color="#64748b" />
          <Text style={styles.infoText}>{item.dateJoined || 'Unknown'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Tenant Management</Text>
          <Text style={styles.subtitle}>{tenants.length} tenants registered</Text>
        </View>
        <TouchableOpacity 
          style={styles.addButton}
          onPress={handleAddTenant}
        >
          <Icon name="plus" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Icon name="magnify" size={20} color="#64748b" />
        <TextInput
          style={styles.searchInput}
          placeholder="Search tenants..."
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Stats */}
      <View style={styles.statsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{tenants.length}</Text>
          <Text style={styles.statLabel}>Total</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{getStatusCount('Paid')}</Text>
          <Text style={styles.statLabel}>Paid</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{getStatusCount('Pending')}</Text>
          <Text style={styles.statLabel}>Pending</Text>
        </View>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{getStatusCount('Overdue')}</Text>
          <Text style={styles.statLabel}>Overdue</Text>
        </View>
      </View>

      {/* Tenants List */}
      {filteredTenants.length === 0 ? (
        <View style={styles.emptyState}>
          <Icon name="account-group" size={60} color="#cbd5e1" />
          <Text style={styles.emptyText}>No tenants found</Text>
          <TouchableOpacity 
            style={styles.emptyButton}
            onPress={handleAddTenant}
          >
            <Text style={styles.emptyButtonText}>Add First Tenant</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={filteredTenants}
          renderItem={renderTenant}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      )}
    </View>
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
  addButton: {
    backgroundColor: '#2563eb',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 10,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#e2e8f0',
  },
  searchInput: {
    flex: 1,
    marginLeft: 10,
    fontSize: 16,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 20,
  },
  statCard: {
    backgroundColor: 'white',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  statNumber: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  tenantCard: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 12,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  tenantHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  tenantName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  tenantDetails: {
    fontSize: 14,
    color: '#64748b',
    marginTop: 2,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  tenantInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  infoItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  infoText: {
    fontSize: 14,
    color: '#64748b',
    marginLeft: 6,
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
  },
  emptyText: {
    fontSize: 18,
    color: '#64748b',
    marginTop: 20,
    marginBottom: 30,
    textAlign: 'center',
  },
  emptyButton: {
    backgroundColor: '#2563eb',
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 12,
  },
  emptyButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default TenantsScreen;