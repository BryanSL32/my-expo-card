import React from 'react';
import { StyleSheet, Text, View, Image, Pressable, Alert } from 'react-native';

export default function App() {
  // Fungsi penanganan saat tombol Hubungi Saya ditekan
  const handlePress = () => {
    Alert.alert(
      'Kontak Saya', 
      'Silakan hubungi saya melalui email:\nbryanstevensonleonardo@unprimdn.ac.id', 
      [
        {
          text: 'OK',
          onPress: () => console.log('OK Pressed')
        }
      ]
    );
  };

  return (
    // Wadah utama layar penuh yang menengahkan kartu secara vertikal dan horizontal
    <View style={styles.layar}>
      {/* Kartu profil utama */}
      <View style={styles.kartu}>
        {/* Foto profil berbentuk lingkaran dengan border */}
        <Image
          source={require('./assets/fotoku.jpg')}
          style={styles.foto}
        />

        {/* Nama Lengkap & Identitas */}
        <Text style={styles.nama}>BRYAN STEVENSON LEONARDO</Text>
        <Text style={styles.nim}>253303620006 | Sistem Information</Text>

        {/* Lencana Skill / Hobi */}
        <View style={styles.tagContainer}>
          <Text style={[styles.tag, styles.tagBiru]}>React Native</Text>
          <Text style={[styles.tag, styles.tagUngu]}>JavaScript</Text>
          <Text style={[styles.tag, styles.tagHijau]}>UI/UX Design</Text>
          <Text style={[styles.tag, styles.tagMerah]}>HTML</Text>
        </View>

        {/* Quote / Motto Hidup */}
        <Text style={styles.quote}>
         "Continuous learning and building solutions that create real-world impact."
        </Text>

        {/* REQ 4 (Bonus Challenge): Tombol Interaktif */}
        <Pressable
          style={({ pressed }) => [
            styles.tombol,
            pressed && styles.tombolTekan,
          ]}
          onPress={handlePress}
        >
          <Text style={styles.teksTombol}>Hubungi Saya</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  // Gaya untuk latar belakang seluruh layar
  layar: {
    flex: 1,
    backgroundColor: '#0f172a', // Dark slate bg
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  // Gaya untuk wadah kartu utama
  kartu: {
    backgroundColor: '#1e293b', // Warna latar kartu (Slate gelap)
    borderRadius: 20,
    padding: 28,
    alignItems: 'center',
    width: '100%',
    maxWidth: 340,
    // Bayangan untuk iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 15,
    // Bayangan untuk Android
    elevation: 8,
  },
  // Gaya foto profil berbentuk lingkaran
  foto: {
    width: 110,
    height: 110,
    borderRadius: 55, // Setengah dari lebar/tinggi
    marginBottom: 16,
    borderWidth: 3,
    borderColor: '#38bdf8', // Border warna cyans
  },
   fotoDiZoom: {
    // --- PERUBAHAN DI SINI ---
    width: 115,                 // DIKECILKAN: Sebelumnya 180, agar zoom tidak terlalu besar
    height: 120,                // DIKECILKAN: Sebelumnya 180
    top: +15,                    // DISESUAIKAN: Sebelumnya -8, agar posisi wajah/kerah pas
    // --------------------------
  },
  // Gaya nama lengkap
  nama: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#f8fafc',
    marginBottom: 4,
    textAlign: 'center',
    letterSpacing: 0.5,
  },
  // Gaya subjudul NIM & Prodi
  nim: {
    fontSize: 13,
    color: '#94a3b8',
    marginBottom: 16,
  },
  // Lay out lencana skill ke samping
  tagContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    justifyContent: 'center',
    marginBottom: 16,
  },
  // Gaya dasar lencana skill
  tag: {
    color: '#ffffff',
    fontSize: 12,
    fontWeight: '600',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    overflow: 'hidden',
  },
  // Warna-warna lencana
  tagBiru: { backgroundColor: '#2563eb' },
  tagUngu: { backgroundColor: '#7c3aed' },
  tagHijau: { backgroundColor: '#059669' },
  tagMerah: { backgroundColor: '#dc2626' },
  // Gaya quote / motto
  quote: {
    fontSize: 13,
    color: '#cbd5e1',
    fontStyle: 'italic',
    textAlign: 'center',
    marginBottom: 20,
    lineHeight: 18,
  },
  // Gaya tombol (Bonus Challenge REQ 4)
  tombol: {
    backgroundColor: '#38bdf8',
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
    // Bayangan tombol
    shadowColor: '#38bdf8',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
  },
  tombolTekan: {
    opacity: 0.8,
  },
  teksTombol: {
    color: '#0f172a',
    fontSize: 14,
    fontWeight: 'bold',
  },
});