import React, { useState } from 'react'
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from 'react-native'

export default function Bai8() {
    const initialData = [
        {
          id: "1",
          title: "React Native là gì?",
          author: "John Doe",
          date: "2021-09-01",
        },
        {
          id: "2",
          title: "Làm quen với Redux",
          author: "Jane Smith",
          date: "2021-09-05",
        },
        {
          id: "3",
          title: "Giới thiệu về JavaScript",
          author: "Alice Johnson",
          date: "2021-09-10",
        },
        {
          id: "4",
          title: "Hướng dẫn CSS Flexbox",
          author: "Bob Brown",
          date: "2021-09-12",
        },
        {
          id: "5",
          title: "Học lập trình web từ đâu?",
          author: "Charlie Davis",
          date: "2021-09-15",
        },
      ];
    
      const [posts, setPosts] = useState(initialData);
    
      const handleLoadMore = () => {
        const newPosts = [
          {
            id: "6",
            title: "Tìm hiểu về Node.js",
            author: "David Green",
            date: "2021-09-20",
          },
          {
            id: "7",
            title: "JavaScript Asynchronous Programming",
            author: "Eve White",
            date: "2021-09-22",
          },
          {
            id: "8",
            title: "React vs Angular",
            author: "Frank Black",
            date: "2021-09-25",
          },
          {
            id: "9",
            title: "Học lập trình Python",
            author: "Grace Blue",
            date: "2021-09-27",
          },
          {
            id: "10",
            title: "Sử dụng Git hiệu quả",
            author: "Hannah Red",
            date: "2021-09-30",
          },
        ];
    
        setTimeout(() => {
          setPosts([...posts, ...newPosts]);
        }, 2000);
      };

  return (
    <View style={styles.container}>
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() =>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Danh sách bài viết</Text>
          <Text style={styles.postCount}>Số lượng bài viết: {posts.length}</Text>
        </View>}
        ListFooterComponent={() => (
          <ActivityIndicator size="large" color="blue" />
        )}
        renderItem={({ item }) => (
          <View style={styles.postItem}>
            <Text>{item.title}</Text>
            <Text>Tác giả: {item.author}</Text>
            <Text>Ngày đăng: {item.date}</Text>
          </View>
        )}
        onEndReached={handleLoadMore}
      />
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20
  },

  header: {
    backgroundColor: "green",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 16,
    marginBottom: 16
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: "#fff"
  },

  postCount: {
    color: "#fff"
  },

  postItem: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#dadada",
    marginBottom: 16,
    padding: 16
  }
});
