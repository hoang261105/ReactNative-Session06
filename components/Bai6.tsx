import React, { useState, useMemo } from 'react';
import { StyleSheet, View, Text, SectionList, TextInput, Keyboard } from 'react-native';

// Dữ liệu mẫu (cấu trúc SectionList)
const ALL_PRODUCTS_DATA = [
  {
    title: 'Thực phẩm',
    data: ['Thịt bò Úc', 'Cá hồi Na Uy', 'Rau hữu cơ', 'Trứng gà ta'],
  },
  {
    title: 'Điện tử',
    data: ['iPhone 15 Pro Max', 'Samsung Galaxy S24 Ultra', 'Laptop Dell XPS 15', 'Tai nghe Sony WH-1000XM5'],
  },
  {
    title: 'Gia dụng',
    data: ['Máy hút bụi Dyson', 'Nồi chiên không dầu Lock&Lock', 'Bàn ủi hơi nước Philips', 'Robot hút bụi Xiaomi'],
  },
  {
    title: 'Thời trang',
    data: ['Áo khoác Blazer', 'Quần Jeans Slim Fit', 'Giày thể thao Nike Air', 'Váy lụa cao cấp'],
  },
];

const ProductItem = ({ name }: { name: string }) => (
  <View style={styles.itemContainer}>
    <Text style={styles.itemText}>{name}</Text>
  </View>
);

export default function ProductListSearch() {
  const [searchText, setSearchText] = useState('');

  const filteredData = useMemo(() => {
    if (!searchText) {
      return ALL_PRODUCTS_DATA;
    }

    const lowerCaseSearchText = searchText.toLowerCase();

    return ALL_PRODUCTS_DATA
      .map(section => {
        // Lọc các item trong Section đó
        const filteredItems = section.data.filter(item =>
          item.toLowerCase().includes(lowerCaseSearchText)
        );

        // Trả về Section mới chỉ chứa các item đã được lọc
        if (filteredItems.length > 0) {
          return {
            ...section,
            data: filteredItems,
          };
        }
        return null; // Bỏ qua Section nếu không có item nào khớp
      })
      .filter(section => section !== null); // Loại bỏ các Sections rỗng
  }, [searchText]); // Chỉ tính toán lại khi searchText thay đổi

  const renderEmptyComponent = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyText}>
        {searchText 
          ? `Không tìm thấy kết quả nào cho "${searchText}"` 
          : 'Danh sách sản phẩm trống.'
        }
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Ô tìm kiếm */}
      <TextInput
        style={styles.searchInput}
        placeholder="Tìm kiếm sản phẩm (ví dụ: iPhone, Laptop, Gà)..."
        value={searchText}
        onChangeText={setSearchText}
        placeholderTextColor="#888"
        // Tùy chọn: Đóng bàn phím khi nhấn nút tìm kiếm trên bàn phím ảo
        onSubmitEditing={Keyboard.dismiss} 
      />

      {/* Section List hiển thị kết quả */}
      <SectionList
        sections={filteredData}
        keyExtractor={(item, index) => item + index} // Đảm bảo key duy nhất
        renderItem={({ item }) => <ProductItem name={item} />}
        renderSectionHeader={({section}) => (
            <View style={styles.sectionHeader}>
                <Text style={styles.sectionTitle}>{section.title}</Text>
            </View>
        )}
        ListEmptyComponent={renderEmptyComponent}
        style={styles.sectionList}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0ffef', // Màu nền nhẹ nhàng
    paddingTop: 50, // Tránh thanh trạng thái
  },
  searchInput: {
    height: 50,
    backgroundColor: '#fff',
    borderRadius: 10,
    paddingHorizontal: 15,
    marginHorizontal: 15,
    marginVertical: 10,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#ccc',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  sectionList: {
    paddingHorizontal: 15,
    paddingBottom: 20,
  },
  sectionHeader: {
    backgroundColor: '#dce0e6',
    paddingVertical: 10,
    paddingHorizontal: 15,
    marginTop: 15,
    marginBottom: 5,
    borderRadius: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#1a1a1a',
  },
  itemContainer: {
    backgroundColor: '#ffffff',
    padding: 18,
    marginBottom: 8,
    borderRadius: 8,
    borderLeftWidth: 5,
    borderLeftColor: '#4CAF50', // Màu nhấn mạnh cho item
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  itemText: {
    fontSize: 16,
    color: '#333',
  },
  emptyContainer: {
    padding: 30,
    alignItems: 'center',
  },
  emptyText: {
    fontSize: 16,
    color: '#888',
    textAlign: 'center',
  }
});