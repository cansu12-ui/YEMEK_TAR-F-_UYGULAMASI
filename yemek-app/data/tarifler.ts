// data/tarifler.ts - GÜNCELLENMİŞ VERSİYON

// --- TIP TANIMLARI ---
export interface Tarif {
    id: number;
    isim: string;
    kategori_slug: string; 
    tur: 'yemek' | 'kahvalti' | 'tatli'; // YENİ ALAN: Tarifin türü
    hazırlık_süresi: number;
    porsiyon: number;
    malzemeler: string[];
    adımlar: string[];
    gorsel: string;
    favori: boolean;
}

export interface KategoriDetay {
    kategori: string;
    isim: string;
    açıklama: string;
    icon: string;
    renk: string;
}

// --- 1. KATEGORİ VERİSİ (Aynı Kaldı) ---
export const KATEGORI_DETAYLARI: KategoriDetay[] = [
    { kategori: 'diyet', isim: 'Diyet', açıklama: 'Hafif ve sağlıklı seçenekler.', icon: 'leaf-outline', renk: '#4CAF50' },
    { kategori: 'vegan', isim: 'Vegan', açıklama: 'Hayvansal ürün içermeyen lezzetler.', icon: 'ios-nutrition-outline', renk: '#00BFFF' },
    { kategori: 'gluten-hassasiyeti', isim: 'Gluten Hassasiyeti', açıklama: 'Glutensiz ve sindirimi kolay tarifler.', icon: 'flame-outline', renk: '#FFD700' },
    { kategori: 'vejetaryen', isim: 'Vejetaryen', açıklama: 'Et içermeyen zengin ve doyurucu yemekler.', icon: 'heart-circle-outline', renk: '#FF6347' },
];

// --- 2. TARİF VERİSİ (Güncellendi) ---
export const TUM_TARIFLER: Tarif[] = [
    {
        id: 1,
        isim: 'Yulaf Ezmeli Fit Kase',
        kategori_slug: 'diyet',
        tur: 'kahvalti', // YENİ TÜR
        hazırlık_süresi: 5,
        porsiyon: 1,
        malzemeler: ['Yulaf Ezmesi', 'Süt', 'Muz', 'Bal'],
        adımlar: ['Yulafı sütle karıştırın.', 'Muz dilimleyin.', 'Bal ekleyerek servis edin.'],
        gorsel: 'https://picsum.photos/400/200?random=1',
        favori: false,
    },
    {
        id: 2,
        isim: 'Mercimek Köftesi (Vegan)',
        kategori_slug: 'vegan',
        tur: 'yemek', // YENİ TÜR
        hazırlık_süresi: 35,
        porsiyon: 4,
        malzemeler: ['Kırmızı Mercimek', 'Bulgur', 'Taze Soğan', 'Maydanoz'],
        adımlar: ['Mercimekleri haşlayın.', 'Bulgur ile karıştırın.', 'Yeşillikleri ekleyip yoğurun.'],
        gorsel: 'https://picsum.photos/400/200?random=2',
        favori: false,
    },
    {
        id: 3,
        isim: 'Glutensiz Tavuk Sote',
        kategori_slug: 'gluten-hassasiyeti',
        tur: 'yemek', // YENİ TÜR
        hazırlık_süresi: 25,
        porsiyon: 2,
        malzemeler: ['Tavuk Göğsü', 'Biber', 'Domates', 'Glutensiz Soya Sosu'],
        adımlar: ['Tavukları soteleyin.', 'Sebzeleri ekleyin.', 'Soya sosu ile tatlandırın.'],
        gorsel: 'https://picsum.photos/400/200?random=3',
        favori: false,
    },
    {
        id: 4,
        isim: 'Şekersiz Yulaflı Kurabiye',
        kategori_slug: 'diyet',
        tur: 'tatli', // YENİ TÜR
        hazırlık_süresi: 40,
        porsiyon: 6,
        malzemeler: ['Yulaf', 'Muz', 'Kakao', 'Ceviz'],
        adımlar: ['Muzu ezin.', 'Tüm malzemeleri karıştırın.', 'Kaşıkla tepsiye dizip pişirin.'],
        gorsel: 'https://picsum.photos/400/200?random=4',
        favori: false,
    },
    {
        id: 5,
        isim: 'Izgara Somon Salata',
        kategori_slug: 'diyet',
        tur: 'yemek', // YENİ TÜR
        hazırlık_süresi: 20,
        porsiyon: 1,
        malzemeler: ['Somon Fileto', 'Yeşil Salata', 'Zeytinyağı', 'Limon'],
        adımlar: ['Somonu ızgarada pişirin.', 'Salata malzemelerini karıştırın.', 'Somon ile servis edin.'],
        gorsel: 'https://picsum.photos/400/200?random=5',
        favori: false,
    },
    {
        id: 6,
        isim: 'Izgara Tavuklu Kinoa Salatası',
        kategori_slug: 'diyet', 
        tur: 'yemek', // YENİ TÜR   
        hazırlık_süresi: 25,
        porsiyon: 1,
        malzemeler: ['Kinoa', 'Tavuk Göğsü', 'Salatalık', 'Domates', 'Zeytinyağı'],
        adımlar: ['Kinoayı haşlayın.', 'Tavuğu ızgarada pişirin.', 'Sebzeleri doğrayıp karıştırın.'],
        gorsel: 'https://picsum.photos/400/200?random=6',
        favori: false,
    },
];