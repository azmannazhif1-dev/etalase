import { StyleSheet, Text, View } from "react-native";
import KartuProduk from "@/components/KartuProduk";
import { WARNA } from "@/constants/warna";
import { DAFTAR_PRODUK } from "@/data/produk";

export default function Beranda() {
  return (
    <View style={styles.layar}>
      <Text style={styles.sapaan}>Halo, selamat datang di halaman etalase👋</Text>
      <Text style={styles.judul}>Temukan barang favoritmu di sini!</Text>

      <View style={styles.grid}>
        <KartuProduk produk={DAFTAR_PRODUK[0]} />
        <KartuProduk produk={DAFTAR_PRODUK[1]} />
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
    marginBottom: 16,
  },
  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
});
