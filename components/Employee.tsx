import React from "react";
import { FlatList, StyleSheet, Text } from "react-native";
import { View } from "react-native";

const employees = [
  { id: "1", name: "John Doe" },
  { id: "2", name: "Jane Smith" },
  { id: "3", name: "Samuel Johnson" },
  { id: "4", name: "Emily Davis" },
  { id: "5", name: "Michael Brown" },
  { id: "6", name: "Sarah Wilson" },
  { id: "7", name: "David Taylor" },
  { id: "8", name: "James Anderson" },
  { id: "9", name: "Mary Thomas" },
  { id: "10", name: "Robert Lee" },
];

export default function Employee() {
  return (
    <View style={styles.container}>
      <Text style={styles.header}>List Employee</Text>
      <FlatList
        data={employees}
        renderItem={({ item }) => (
          <View style={styles.employeeItem}>
            <Text style={styles.employeeName}>{item.name}</Text>
          </View>
        )}
        keyExtractor={(item) => item.id}
        style={{flex: 1}}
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
    
    employeeItem: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 10,
      marginBottom: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
    },
    employeeName: {
      fontSize: 18,
      color: '#555',
    },
  });