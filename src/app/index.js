import KartuProduk from "@/components/KartuProduk";
import { WARNA } from "@/constants/warna";
import { DAFTAR_PRODUK } from "@/data/produk";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { useState } from "react";

export default function Beranda() {
  const [favorit, setFavorit] = useState([]);
  function ubahFavorit(id) {
    if (favorit.includes(id)) {
      setFavorit(favorit.filter((idFavorit) => idFavorit !== id));
    } else {
      setFavorit([...favorit, id]);
    }
  }
  return (
    <View style={styles.layar}>
      <View style={styles.kepala}>
        <Text style={styles.sapaan}>Halo, selamat datang 👋</Text>
        <Text style={styles.judul}>Temukan produk favoritmu</Text>
      </View>

      <FlatList
        data={DAFTAR_PRODUK}
        keyExtractor={(produk) => produk.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.barisKolom}
        contentContainerStyle={styles.isiDaftar}
        renderItem={({ item }) => <KartuProduk produk={item} favorit={favorit.includes(item.id)} onTekanFavorit={() => ubahFavorit(item.id)} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  layar: {
    flex: 1,
  },
  kepala: {
    paddingHorizontal: 16,
    paddingTop: 16,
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
  isiDaftar: {
    paddingHorizontal: 16,
  },
  barisKolom: {
    justifyContent: "space-between",
  },
});
