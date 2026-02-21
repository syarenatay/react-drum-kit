export interface DrumKeyData {
    id: string;
    label: string;   // Ekranda görünecek harf
    soundName: string;
    keyCode: string;
    fileName: string;  // ses dosyası için file name kullanacağız
}

export interface DrumKitProps {
    keys: DrumKeyData[];
}
