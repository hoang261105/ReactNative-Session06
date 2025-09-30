import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, View, ActivityIndicator } from 'react-native';

const initialEmployees = [
  { id: '1', name: 'John Doe' },
  { id: '2', name: 'Jane Smith' },
  { id: '3', name: 'Samuel Johnson' },
  { id: '4', name: 'Emily Davis' },
  { id: '5', name: 'Michael Brown' },
];

export default function App() {
  const [employees, setEmployees] = useState(initialEmployees);
  const [refreshing, setRefreshing] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

  // Hàm tạo ID duy nhất dựa trên thời gian
  const generateUniqueId = () => {
    return Date.now().toString() + Math.random().toString(36).substring(2);
  };

  const fetchMoreData = () => {
    if (loadingMore) return;
    
    setLoadingMore(true);
    setTimeout(() => {
      // Tạo một mảng dữ liệu mới với các ID duy nhất
      const newEmployeesData = [
        { id: generateUniqueId(), name: 'Sarah Wilson' },
        { id: generateUniqueId(), name: 'David Taylor' },
        { id: generateUniqueId(), name: 'James Anderson' },
        { id: generateUniqueId(), name: 'Mary Thomas' },
        { id: generateUniqueId(), name: 'Robert Lee' },
      ];
      setEmployees(prevEmployees => [...prevEmployees, ...newEmployeesData]);
      setLoadingMore(false);
    }, 1500); 
  };

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setEmployees(initialEmployees);
    }, 1500); 
    setRefreshing(false);
  };

  const renderFooter = () => {
    if (!loadingMore) return null;
    return (
      <View style={styles.footer}>
        <ActivityIndicator size="small" color="#333" />
      </View>
    );
  };

  const renderHeader = () => {
    return (
        <Text style={styles.header}>List Employee</Text>
    )
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={employees}
        renderItem={({ item }) => (
          <View style={styles.employeeItem}>
            <Text style={styles.employeeName}>{item.name}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
        style={styles.list}
        onEndReached={fetchMoreData}
        onEndReachedThreshold={0.5}
        onRefresh={handleRefresh}
        refreshing={refreshing}
        ListFooterComponent={renderFooter}
        ListHeaderComponent={renderHeader}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0f0f0',
    paddingTop: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 20,
    color: '#333',
  },
  list: {
    flex: 1,
    paddingHorizontal: 15,
  },
  employeeItem: {
    backgroundColor: '#fff',
    padding: 20,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  employeeName: {
    fontSize: 18,
    color: '#555',
  },
  footer: {
    paddingVertical: 20,
  },
});