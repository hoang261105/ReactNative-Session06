import React from 'react'
import { SectionList, StyleSheet, Text, View } from 'react-native';

const DATA = [
    {
      title: 'Điện thoại',
      data: [
        {
            id: 1,
            name: 'iPhone'
        },
        {
            id: 2,
            name: 'Samsung Galaxy'
        },
        {
            id: 3,
            name: 'Google Pixel'
        }
      ],
    },
    {
      title: 'Laptop',
      data: [
        {
            id: 4,
            name: 'MacBook Pro'
        },
        {
            id: 5,
            name: 'Dell XPS'
        },
        {
            id: 6,
            name: 'Lenovo ThinkPad'
        }
      ],
    },
    {
      title: 'Máy tính bảng',
      data: [
        {
            id: 7,
            name: 'iPad Pro'
        },
        {
            id: 8,
            name: 'Samsung Galaxy Tab'
        },
        {
            id: 9,
            name: 'Microsoft Surface'
        }
      ],
    },
  ];

  
export default function Bai5() {
  return (
    <View style={styles.container}>
      <SectionList
        sections={DATA}
        renderItem={(item) => (
            <View style={styles.itemContainer}>
              <Text style={styles.itemText}>{item.item.name}</Text>
            </View>
          )}
        renderSectionHeader={
            ({ section }) => (
                <View style={styles.sectionHeader}>
                  <Text style={styles.sectionTitle}>{section.title}</Text>
                </View>
              )
        }
        style={styles.sectionList}
      />
    </View>
  )
}

const styles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: '#f0f0f0',
      paddingTop: 50, // Thêm paddingTop để tránh bị che bởi thanh trạng thái
    },
    sectionList: {
      paddingHorizontal: 15,
    },
    sectionHeader: {
      backgroundColor: '#e0e0e0',
      paddingVertical: 10,
      paddingHorizontal: 15,
      marginTop: 10,
      marginBottom: 5,
      borderRadius: 8,
    },
    sectionTitle: {
      fontSize: 20,
      fontWeight: 'bold',
      color: '#333',
    },
    itemContainer: {
      backgroundColor: '#fff',
      padding: 15,
      marginBottom: 10,
      borderRadius: 8,
      shadowColor: '#000',
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    itemText: {
      fontSize: 16,
      color: '#555',
    },
  });