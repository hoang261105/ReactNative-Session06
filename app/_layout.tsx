import Bai2 from "@/components/Bai2";
import Bai3 from "@/components/Bai3";
import Bai4 from "@/components/Bai4";
import Bai5 from "@/components/Bai5";
import ProductListSearch from "@/components/Bai6";
import Bai7 from "@/components/Bai7";
import Bai8 from "@/components/Bai8";
import Employee from "@/components/Employee";
import React, { useState } from "react";
import {
  ScrollView,
  View,
  Text,
  FlatList,
  ActivityIndicator,
  SectionList,
  StyleSheet,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function RootLayout() {
  // const [data, setData] = useState(
  //   Array.from({ length: 100 }, (_, index) => `Item ${index + 1}`)
  // );

  // const [isLoading, setIsLoading] = useState(false);
  // const [refreshing, setRefreshing] = useState(false);

  // // Dữ liệu dành cho sectionList
  // const DATA = [
  //   {
  //     title: "A",
  //     data: [
  //       {
  //         id: 1,
  //         name: "Anh",
  //       },
  //       {
  //         id: 2,
  //         name: "Ánh",
  //       },
  //     ],
  //   },
  //   {
  //     title: "B",
  //     data: [
  //       {
  //         id: 3,
  //         name: "Bình",
  //       },
  //       {
  //         id: 4,
  //         name: "Bảo",
  //       },
  //     ],
  //   },
  // ];

  // const handleLoadMore = () => {
  //   setIsLoading(true);
  //   setTimeout(() => {
  //     const newData = Array.from(
  //       { length: 100 },
  //       (_, index) => `Item ${data.length + 1 + index}`
  //     );
  //     setData([...data, ...newData]);
  //     console.log("Load more");
  //   }, 1000);
  //   setIsLoading(false);
  // };

  // const handleRefresh = () => {
  //   setRefreshing(true);
  //   setTimeout(() => {
  //     setData(
  //       Array.from({ length: 100 }, (_, index) => `New data ${index + 1}`)
  //     );
  //   }, 1000);
  //   setRefreshing(false);
  // };

  return (
    // <SafeAreaView style={{ flex: 1 }}>
    //   <View>
    //     <Text>Render data with map</Text>
    //     {/* {data.map((item, index) => (
    //         <View key={index}>
    //           <Text>{item}</Text>
    //         </View>
    //       ))} */}

    //     {/* <FlatList
    //       data={data}
    //       horizontal={false}
    //       keyExtractor={(item) => item}
    //       renderItem={({ item }) => (
    //         <View>
    //           <Text>{item}</Text>
    //         </View>
    //       )}
    //       // Chỉ được sd nếu data là [], null hoặc undefined
    //       ListEmptyComponent={() => (
    //         <View>
    //           <Text>Không có dữ liệu</Text>
    //         </View>
    //       )}
    //       ListHeaderComponent={() => (
    //         <View>
    //           <Text>Tiêu đề của FlatList</Text>
    //         </View>
    //       )}
    //       ListFooterComponent={
    //         isLoading ? <ActivityIndicator size="large" color="red" /> : null
    //       }
    //       onEndReached={handleLoadMore}
    //       onRefresh={handleRefresh}
    //       refreshing={refreshing}
    //     /> */}
    //   </View>

    //   <SectionList
    //     sections={DATA}
    //     renderItem={({ item }) => <Text style={{marginLeft: 20}}>{item.name}</Text>}
    //     renderSectionHeader={({ section }) => <Text>{section.title}</Text>}
    //   />
    // </SafeAreaView>

    

    <SafeAreaView style={{ flex: 1, flexDirection: "column" }}>
      <ScrollView>
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 1</Text>
          <Employee />
        </View>
        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 2</Text>
          <Bai2 />
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 3</Text>
          <Bai3 />
        </View>

        {/* <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 4</Text>
          <Bai4 />
        </View> */}

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 5</Text>
          <Bai5 />
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 6</Text>
          <ProductListSearch />
        </View>

        <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 7</Text>
          <Bai7 />
        </View>

        {/* <View style={styles.sectionContainer}>
          <Text style={styles.sectionHeader}>Bài 8</Text>
          <Bai8 />
        </View> */}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  sectionContainer: {
    flex: 1, // Mỗi section sẽ chiếm 1 phần không gian bằng nhau
    marginBottom: 20,
  },
  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 10,
  },
});

