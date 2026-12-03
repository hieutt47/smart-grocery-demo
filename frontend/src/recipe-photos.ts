export interface RecipePhotoEntry {
  name: string;
  position?: string;
  smallWidth: number;
  small: string;
  large: string;
  width: number;
  height: number;
}

export const RECIPE_PHOTOS: Record<string, RecipePhotoEntry> = {
  'rau-muong-xao': {
    name: 'Rau muống xào tỏi',
    smallWidth: 480,
    small: new URL('./assets/recipes/rau-muong-xao-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/rau-muong-xao-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'thit-kho-trung': {
    name: 'Thịt kho trứng',
    smallWidth: 480,
    small: new URL('./assets/recipes/thit-kho-trung-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/thit-kho-trung-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'dau-hu-nhoi-thit-sot-ca': {
    name: 'Đậu hũ dồn thịt sốt cà chua',
    smallWidth: 480,
    small: new URL('./assets/recipes/dau-hu-nhoi-thit-sot-ca-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/dau-hu-nhoi-thit-sot-ca-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'bo-xao-ca-chua': {
    name: 'Bò xào cà chua',
    smallWidth: 480,
    small: new URL('./assets/recipes/bo-xao-ca-chua-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/bo-xao-ca-chua-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'uc-ga-ap-chao-bong-cai': {
    name: 'Ức gà áp chảo bông cải',
    smallWidth: 480,
    small: new URL('./assets/recipes/uc-ga-ap-chao-bong-cai-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/uc-ga-ap-chao-bong-cai-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'tom-rim-man-ngot': {
    name: 'Tôm rim mặn ngọt',
    smallWidth: 480,
    small: new URL('./assets/recipes/tom-rim-man-ngot-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/tom-rim-man-ngot-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-bi-tom': {
    name: 'Canh bí đỏ nấu tôm',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-bi-tom-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-bi-tom-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ca-basa-ap-chao-chanh': {
    name: 'Cá basa áp chảo sốt chanh',
    smallWidth: 480,
    small: new URL('./assets/recipes/ca-basa-ap-chao-chanh-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ca-basa-ap-chao-chanh-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'trung-cuon-rau-cu': {
    name: 'Trứng cuộn rau củ',
    smallWidth: 480,
    small: new URL('./assets/recipes/trung-cuon-rau-cu-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/trung-cuon-rau-cu-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'suon-xao-chua-ngot': {
    name: 'Sườn xào chua ngọt',
    smallWidth: 480,
    small: new URL('./assets/recipes/suon-xao-chua-ngot-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/suon-xao-chua-ngot-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'nem-ran-ha-noi': {
    name: 'Nem rán giòn rụm',
    smallWidth: 480,
    small: new URL('./assets/recipes/nem-ran-ha-noi-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/nem-ran-ha-noi-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'bun-cha-nuong': {
    name: 'Bún chả nướng tại nhà',
    smallWidth: 480,
    small: new URL('./assets/recipes/bun-cha-nuong-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/bun-cha-nuong-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'vit-om-sau': {
    name: 'Vịt om sấu khoai bùi',
    smallWidth: 480,
    small: new URL('./assets/recipes/vit-om-sau-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/vit-om-sau-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ca-dieu-hong-hap-xi-dau': {
    name: 'Cá diêu hồng hấp xì dầu cuốn bánh tráng',
    smallWidth: 480,
    small: new URL('./assets/recipes/ca-dieu-hong-hap-xi-dau-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ca-dieu-hong-hap-xi-dau-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'pho-cuon-thit-bo': {
    name: 'Phở cuốn thịt bò rau sống',
    smallWidth: 480,
    small: new URL('./assets/recipes/pho-cuon-thit-bo-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/pho-cuon-thit-bo-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ech-rang-muoi-sa': {
    name: 'Đùi ếch rang muối sả thơm',
    smallWidth: 480,
    small: new URL('./assets/recipes/ech-rang-muoi-sa-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ech-rang-muoi-sa-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ech-xao-sa-ot': {
    name: 'Ếch xào sả ớt cay nhẹ',
    smallWidth: 480,
    small: new URL('./assets/recipes/ech-xao-sa-ot-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ech-xao-sa-ot-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'bo-luc-lac-ot-chuong': {
    name: 'Bò lúc lắc ớt chuông',
    smallWidth: 480,
    small: new URL('./assets/recipes/bo-luc-lac-ot-chuong-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/bo-luc-lac-ot-chuong-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ga-nuong-mat-ong': {
    name: 'Gà nướng mật ong nồi chiên',
    smallWidth: 480,
    small: new URL('./assets/recipes/ga-nuong-mat-ong-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ga-nuong-mat-ong-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-suon-cu-qua': {
    name: 'Canh sườn non hầm cà rốt khoai tây',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-suon-cu-qua-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-suon-cu-qua-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ba-chi-rang-chay-canh': {
    name: 'Ba chỉ rang cháy cạnh mắm tỏi',
    smallWidth: 480,
    small: new URL('./assets/recipes/ba-chi-rang-chay-canh-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ba-chi-rang-chay-canh-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ga-rang-gung': {
    name: 'Gà rang gừng',
    smallWidth: 480,
    small: new URL('./assets/recipes/ga-rang-gung-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ga-rang-gung-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'trung-chien-hanh': {
    name: 'Trứng chiên hành',
    smallWidth: 480,
    small: new URL('./assets/recipes/trung-chien-hanh-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/trung-chien-hanh-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-cai-dau-hu': {
    name: 'Canh cải đậu hũ',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-cai-dau-hu-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-cai-dau-hu-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'dau-hu-sot-ca': {
    name: 'Đậu hũ sốt cà chua',
    smallWidth: 480,
    small: new URL('./assets/recipes/dau-hu-sot-ca-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/dau-hu-sot-ca-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ca-thu-kho': {
    name: 'Cá thu kho gừng',
    smallWidth: 480,
    small: new URL('./assets/recipes/ca-thu-kho-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ca-thu-kho-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'thit-rang': {
    name: 'Thịt heo rang gừng',
    smallWidth: 480,
    small: new URL('./assets/recipes/thit-rang-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/thit-rang-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-ca-trung': {
    name: 'Canh cà chua trứng',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-ca-trung-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-ca-trung-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'salad-dua-leo': {
    name: 'Salad dưa leo cà chua',
    smallWidth: 480,
    small: new URL('./assets/recipes/salad-dua-leo-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/salad-dua-leo-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'mi-xao-rau': {
    name: 'Mì xào rau củ',
    smallWidth: 480,
    small: new URL('./assets/recipes/mi-xao-rau-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/mi-xao-rau-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-chua-ca': {
    name: 'Canh chua cá',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-chua-ca-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-chua-ca-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'bo-xao-rau-muong': {
    name: 'Bò xào rau muống',
    smallWidth: 480,
    small: new URL('./assets/recipes/bo-xao-rau-muong-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/bo-xao-rau-muong-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'thit-heo-xao-chua-ngot': {
    name: 'Thịt heo xào chua ngọt',
    smallWidth: 480,
    small: new URL('./assets/recipes/thit-heo-xao-chua-ngot-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/thit-heo-xao-chua-ngot-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-cai-thit-bam': {
    name: 'Canh cải thịt băm',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-cai-thit-bam-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-cai-thit-bam-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'dau-hu-chien-gion': {
    name: 'Đậu hũ chiên giòn',
    smallWidth: 480,
    small: new URL('./assets/recipes/dau-hu-chien-gion-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/dau-hu-chien-gion-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ga-xao-nam': {
    name: 'Gà xào nấm tươi',
    smallWidth: 480,
    small: new URL('./assets/recipes/ga-xao-nam-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ga-xao-nam-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-khoai-tay-thit': {
    name: 'Canh khoai tây hầm thịt',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-khoai-tay-thit-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-khoai-tay-thit-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'salad-uc-ga-bo': {
    name: 'Salad ức gà quả bơ',
    smallWidth: 480,
    small: new URL('./assets/recipes/salad-uc-ga-bo-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/salad-uc-ga-bo-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'bo-xao-bong-cai': {
    name: 'Thịt bò xào bông cải xanh',
    smallWidth: 480,
    small: new URL('./assets/recipes/bo-xao-bong-cai-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/bo-xao-bong-cai-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'tom-xao-dau-que': {
    name: 'Tôm xào đậu que giòn ngọt',
    smallWidth: 480,
    small: new URL('./assets/recipes/tom-xao-dau-que-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/tom-xao-dau-que-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'ga-xao-ot-chuong': {
    name: 'Ức gà xào ớt chuông',
    smallWidth: 480,
    small: new URL('./assets/recipes/ga-xao-ot-chuong-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/ga-xao-ot-chuong-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'salad-trung-bo': {
    name: 'Salad trứng gà quả bơ',
    smallWidth: 480,
    small: new URL('./assets/recipes/salad-trung-bo-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/salad-trung-bo-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'yen-mach-trung-bo': {
    name: 'Yến mạch mặn trứng ốp bơ',
    smallWidth: 480,
    small: new URL('./assets/recipes/yen-mach-trung-bo-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/yen-mach-trung-bo-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'dau-hu-hap-xi-dau': {
    name: 'Đậu hũ non hấp xì dầu gừng',
    smallWidth: 480,
    small: new URL('./assets/recipes/dau-hu-hap-xi-dau-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/dau-hu-hap-xi-dau-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'canh-bong-cai-thit-bam': {
    name: 'Canh bông cải xanh thịt băm',
    smallWidth: 480,
    small: new URL('./assets/recipes/canh-bong-cai-thit-bam-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/canh-bong-cai-thit-bam-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  },
  'mien-tron-bo': {
    name: 'Miến trộn thịt bò rau cải',
    smallWidth: 480,
    small: new URL('./assets/recipes/mien-tron-bo-480.jpg', import.meta.url).href,
    large: new URL('./assets/recipes/mien-tron-bo-960.jpg', import.meta.url).href,
    width: 960,
    height: 717
  }
};
