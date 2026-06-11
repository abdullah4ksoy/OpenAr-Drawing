# AR Drawing Mobil - Geliştirme Süreci (Development Process)

## Proje Hedefleri
- **Saydamlaştırıp Çizim:** Kamera görüntüsünü arkaplan yapıp üstüne galeriden seçilen resmi yarı saydam şekilde yerleştirerek gerçek dünyada (veya dijital tablette) çizim yapabilme.
- **Sabitleyip Çizim (Kağıt Yönetimi / Ekran Kilidi):** Resmi istenilen boyuta ve konuma getirdikten sonra ekranı kilitleyip dokunmaları devre dışı bırakarak telefonun/tabletin üstüne kağıt koyup rahatça çizim yapabilme.
- **Özgür ve Ücretsiz:** Reklamsız, tamamen ücretsiz açık kaynak (React Native) bir mobil alternatif.

## Aşamalar
1. **Planlama ve Kurulum:**
   - Expo tabanlı React Native projesi oluşturulması.
   - Kamera (expo-camera) ve resim seçme (expo-image-picker) izinlerinin ayarlanması.
2. **Kamera & Katman Mimarisi (Phase 1):**
   - Kamera önizlemesinin arka plan olarak ayarlanması.
   - Üstüne seçilen resmi sürükleme, boyutlandırma (pinch-to-zoom) özellikleri ile yerleştirme.
   - Bir kaydırıcı (slider) ile resmin saydamlığının dinamik olarak ayarlanması.
3. **Ekran Kilidi - Kağıt Modu (Phase 2):**
   - "Kilitle" butonuna basıldığında tüm arayüz butonlarının ve resim hareket ettirme özelliklerinin devre dışı bırakılması.
   - İstenmeyen dokunuşlar engellenerek gerçek kağıt ile çalışmaya uygun ortamın yaratılması.
   - Kapsamlı bir "Kilidi Aç" (örneğin uzun basma veya kenardan çekme) mekanizması ekleme.
4. **Test ve İyileştirme:**
   - Gerçek Android ve iOS cihazlarda Expo Go ile test edilmesi.
   - Kamera performansının ve saydamlık akıcılığının optimize edilmesi.
