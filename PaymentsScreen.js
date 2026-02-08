import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
  FlatList,
} from 'react-native';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const PaymentsScreen = () => {
  const [payments, setPayments] = useState([
    { id: '1', tenant: 'John Kamau', amount: 5000, method: 'M-Pesa', date: '2024-01-15', status: 'Completed' },
    { id: '2', tenant: 'Mary Wanjiku', amount: 6000, method: 'Bank', date: '2024-01-14', status: 'Completed' },
    { id: '3', tenant: 'Peter Mwangi', amount: 7000, method: 'M-Pesa', date: '2024-01-13', status: 'Pending' },
    { id: '4', tenant: 'Sarah Atieno', amount: 5500, method: 'Cash', date: '2024-01-12', status: 'Completed' },
    { id: '5', tenant: 'James Omondi', amount: 8000, method: 'Bank', date: '2024-01-11', status: 'Failed' },
  ]);
  const [filter, setFilter] = useState('All');

  const filteredPayments = filter === 'All' 
    ? payments 
    : payments.filter(p => p.status === filter);

  const totalReceived = payments
    .filter(p => p.status === 'Completed')
    .reduce((sum, p) => sum + p.amount, 0);

  const renderPayment = ({ item }) => (
    <View style={styles.paymentCard}>
      <View style={styles.paymentHeader}>
        <View>
          <Text style={styles.tenantName}>{item.tenant}</Text>
          <Text style={styles.paymentDate}>{item.date}</Text>
        </View>
        <View style={[
          styles.statusBadge,
          { backgroundColor: item.status === 'Completed' ? '#10b981' : item.status === 'Pending' ? '#f59e0b' : '#ef4444' }
        ]}>
          <Text style={styles.statusText}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.paymentDetails}>
        <View style={styles.amountContainer}>
          <Text style={styles.amountLabel}>Amount</Text>
          <Text style={styles.amount}>Ksh {item.amount.toLocaleString()}</Text>
        </View>
        <View style={styles.methodContainer}>
          <Text style={styles.methodLabel}>Method</Text>
          <View style={styles.methodBadge}>
            <Icon 
              name={item.method === 'M-Pesa' ? 'cellphone' : item.method === 'Bank' ? 'bank' : 'cash'} 
              size={16} 
              color="#2563eb" 
            />
            <Text style={styles.methodText}>{item.method}</Text>
          </View>
        </View>
      </View>

      <View style={styles.paymentActions}>
        <TouchableOpacity style={styles.receiptButton}>
          <Icon name="receipt" size={20} color="#64748b" />
          <Text style={styles.actionText}>Receipt</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.remindButton}>
          <Icon name="bell" size={20} color="#f59e0b" />
          <Text style={styles.actionText}>Remind</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.moreButton}>
          <Icon name="dots-horizontal" size={20} color="#64748b" />
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Payments</Text>
          <Text style={styles.subtitle}>Financial transactions</Text>
        </View>
        <TouchableOpacity style={styles.addButton}>
          <Icon name="plus" size={24} color="white" />
        </TouchableOpacity>
      </View>

      {/* Summary Card */}
      <View style={styles.summaryCard}>
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Total Received</Text>
          <Text style={styles.summaryAmount}>Ksh {totalReceived.toLocaleString()}</Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>Pending</Text>
          <Text style={styles.summaryPending}>
            {payments.filter(p => p.status === 'Pending').length}
          </Text>
        </View>
        <View style={styles.summaryDivider} />
        <View style={styles.summaryItem}>
          <Text style={styles.summaryLabel}>This Month</Text>
          <Text style={styles.summaryMonth}>{payments.length}</Text>
        </View>
      </View>

      {/* Filter Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterContainer}>
        {['All', 'Completed', 'Pending', 'Failed'].map((tab) => (
          <TouchableOpacity
            key={tab}
            style={[styles.filterTab, filter === tab && styles.filterTabActive]}
            onPress={() => setFilter(tab)}
          >
            <Text style={[styles.filterText, filter === tab && styles.filterTextActive]}>
              {tab}
            </Text>
            {filter === tab && <View style={styles.filterIndicator} />}
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Recent Payments */}
      <Text style={styles.sectionTitle}>Recent Payments</Text>
      
      <FlatList
        data={filteredPayments}
        renderItem={renderPayment}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
      />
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
  summaryCard: {
    backgroundColor: 'white',
    margin: 20,
    borderRadius: 12,
    padding: 20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 3,
    elevation: 2,
  },
  summaryItem: {
    alignItems: 'center',
    flex: 1,
  },
  summaryLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  summaryAmount: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#10b981',
  },
  summaryPending: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f59e0b',
  },
  summaryMonth: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563eb',
  },
  summaryDivider: {
    width: 1,
    height: 40,
    backgroundColor: '#e2e8f0',
  },
  filterContainer: {
    paddingHorizontal: 20,
    marginBottom: 20,
  },
  filterTab: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    marginRight: 10,
    borderRadius: 20,
    backgroundColor: '#f1f5f9',
  },
  filterTabActive: {
    backgroundColor: '#dbeafe',
  },
  filterText: {
    color: '#64748b',
    fontWeight: '600',
  },
  filterTextActive: {
    color: '#2563eb',
  },
  filterIndicator: {
    position: 'absolute',
    bottom: -5,
    left: '25%',
    right: '25%',
    height: 3,
    backgroundColor: '#2563eb',
    borderRadius: 1.5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1e293b',
    marginHorizontal: 20,
    marginBottom: 15,
  },
  listContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  paymentCard: {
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
  paymentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  tenantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  paymentDate: {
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
  paymentDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  amountContainer: {
    flex: 1,
  },
  amountLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  amount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1e293b',
  },
  methodContainer: {
    flex: 1,
    alignItems: 'flex-end',
  },
  methodLabel: {
    fontSize: 12,
    color: '#64748b',
    marginBottom: 4,
  },
  methodBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f1f5f9',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  methodText: {
    marginLeft: 6,
    color: '#2563eb',
    fontWeight: '600',
  },
  paymentActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    borderTopWidth: 1,
    borderTopColor: '#e2e8f0',
    paddingTop: 15,
  },
  receiptButton: {
    alignItems: 'center',
  },
  remindButton: {
    alignItems: 'center',
  },
  moreButton: {
    alignItems: 'center',
  },
  actionText: {
    fontSize: 12,
    color: '#64748b',
    marginTop: 4,
  },
});

export default PaymentsScreen;