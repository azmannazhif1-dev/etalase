import { Image, StyleSheet, Text, View } from "react-native";
import { WARNA } from "@/constants/warna";
import { DAFTAR_PRODUK } from "@/data/produk";

export default function Beranda() {
  const produk = DAFTAR_PRODUK[0];
  return (
    <View style={styles.layar}>
      <Text style={styles.sapaan}>Halo, selamat datang di halaman etalase👋</Text>
      <Text style={styles.judul}>Temukan barang favoritmu di sini!</Text>
      <View>
        <Image source={{ uri: produk.thumbnail }} style={{ width: 150, height: 150 }} />
        <Text>{produk.title}</Text>
        <Text>${produk.price}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
    padding: 16,
  },
  sapaan: {
    fontSize: 14,
    color: WARNA.teksRedup,
  },
  judul: {
    fontSize: 22,
    fontWeight: "bold",
    color: WARNA.teks,
    marginTop: 4,
  },
});
