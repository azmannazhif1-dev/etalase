import { StyleSheet, Text, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { WARNA } from "@/constants/warna";

export default function DetailProduk() {
  const { id } = useLocalSearchParams();

  return (
    <View style={styles.tengah}>
      <Text style={styles.teks}>Halaman detail produk</Text>
      <Text style={styles.id}>ID: {id}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  tengah: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  teks: {
    fontSize: 16,
    color: WARNA.teksRedup,
  },
  id: {
    fontSize: 32,
    fontWeight: "bold",
    color: WARNA.utama,
    marginTop: 8,
  },
});
