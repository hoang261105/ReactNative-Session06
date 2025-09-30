import React, { useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Bai7() {
  const initialData = [
    {
      id: "1",
      name: "iPhone 13",
      price: 799,
      description: "Điện thoại thông minh Apple iPhone 13.",
      details: "Màn hình 6.1 inch, camera 12MP, bộ nhớ 128GB.",
    },
    {
      id: "2",
      name: "Samsung Galaxy S21",
      price: 999,
      description: "Điện thoại cao cấp Samsung Galaxy S21.",
      details: "Màn hình 6.2 inch, camera 64MP, bộ nhớ 128GB.",
    },
    {
      id: "3",
      name: "MacBook Pro",
      price: 1299,
      description: "Máy tính xách tay Apple MacBook Pro.",
      details: "Màn hình Retina 13 inch, vi xử lý M1, 256GB SSD.",
    },
    {
      id: "4",
      name: "Dell XPS 13",
      price: 1099,
      description: "Laptop Dell XPS 13 với thiết kế mỏng nhẹ.",
      details: "Màn hình 13 inch, vi xử lý Intel Core i7, 512GB SSD.",
    },
    {
      id: "5",
      name: "Sony WH-1000XM4",
      price: 349,
      description: "Tai nghe Sony WH-1000XM4 chống ồn.",
      details: "Chống ồn chủ động, thời gian sử dụng lên đến 30 giờ.",
    },
    {
      id: "6",
      name: "Apple Watch Series 7",
      price: 399,
      description: "Đồng hồ thông minh Apple Watch Series 7.",
      details: "Màn hình 1.7 inch, GPS, theo dõi sức khoẻ.",
    },
    {
      id: "7",
      name: "iPad Pro",
      price: 799,
      description: "Máy tính bảng Apple iPad Pro.",
      details: "Màn hình 11 inch, chip M1, bộ nhớ 128GB.",
    },
  ];

  const [datas, setDatas] = useState(initialData);

  const handleLoadMore = () => {
    const newData = [
        {
          id: "8",
          name: "Google Pixel 6",
          price: 599,
          description: "Điện thoại Google Pixel 6.",
          details: "Màn hình 6.4 inch, camera 50MP, bộ nhớ 128GB.",
        },
        {
          id: "9",
          name: "OnePlus 9 Pro",
          price: 1069,
          description: "Điện thoại OnePlus 9 Pro.",
          details: "Màn hình 6.7 inch, camera 48MP, bộ nhớ 256GB.",
        },
        {
          id: "10",
          name: "Apple AirPods Pro",
          price: 249,
          description: "Tai nghe không dây Apple AirPods Pro.",
          details: "Chống ồn chủ động, thời gian sử dụng lên đến 24 giờ.",
        },
      ];


    setTimeout(() => {
      setDatas([...initialData, ...newData]);
    }, 2000);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={datas}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={() => (
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Danh sách sản phẩm</Text>
            <Text style={styles.productCount}>
              Số lượng sản phẩm: {datas.length}
            </Text>
          </View>
        )}
        ListFooterComponent={() => (
          <ActivityIndicator size="large" color="blue" />
        )}
        renderItem={({ item }) => (
          <View style={styles.productItem}>
            <Text style={styles.productName}>{item.name}</Text>
            <Text style={styles.productPrice}>${item.price}</Text>
            <Text>{item.description}</Text>
            <Text style={styles.productDetails}>{item.details}</Text>
          </View>
        )}
        onEndReached={handleLoadMore}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    margin: 20,
  },

  header: {
    backgroundColor: "green",
    borderTopLeftRadius: 8,
    borderTopRightRadius: 8,
    padding: 16,
    marginBottom: 16,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: "#fff",
  },

  productCount: {
    color: "#fff",
  },

  productItem: {
    backgroundColor: "#fff",
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#dadada",
    marginBottom: 16,
    padding: 16,
  },

  productName: {
    fontSize: 18,
    fontWeight: "bold",
  },

  productPrice: {
    color: "green"
  },

  productDetails: {
    fontSize: 14,
    color: "#666",
  }
});
