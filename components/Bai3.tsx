import React, { useState } from "react";
import { StyleSheet, View, Text, FlatList, TouchableOpacity } from 'react-native';

export default function Bai3() {
  const [courses, setCourses] = useState([
    { id: '1', name: 'HTML' },
    { id: '2', name: 'CSS' },
    { id: '3', name: 'JavaScript' },
    { id: '4', name: 'Java' },
  ]);

  const handleLoadMore = () => {
    const newCourses = [
      { id: '5', name: 'React' },
      { id: '6', name: 'Node.js' },
    ];
    setCourses([...courses, ...newCourses]);
  }
  return (
    <View style={styles.container}>
      <Text style={styles.header}>Danh sách Khóa học</Text>
      
      <FlatList
        data={courses}
        renderItem={({ item }) => (<View style={styles.courseItem}>
            <Text style={styles.courseName}>{item.name}</Text>
          </View>
        )}
        keyExtractor={item => item.id}
        style={styles.list}
      />

      <TouchableOpacity style={styles.button} onPress={handleLoadMore}>
        <Text style={styles.buttonText}>TẢI THÊM</Text>
      </TouchableOpacity>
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
    courseItem: {
      backgroundColor: '#fff',
      padding: 20,
      borderRadius: 8,
      marginBottom: 10,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    courseName: {
      fontSize: 18,
      color: '#555',
    },
    button: {
      backgroundColor: '#3498db',
      padding: 15,
      borderRadius: 8,
      marginHorizontal: 15,
      marginVertical: 20,
      alignItems: 'center',
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.2,
      shadowRadius: 4,
      elevation: 5,
    },
    buttonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
  });