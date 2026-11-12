/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * Dataset extracted from Top_100_Artist_-_List_of_Cities_Performed_-_v1.pdf
 * Contains performance cities for OPM Solo Artists and Bands across:
 * - Metro Manila
 * - Luzon
 * - Visayas
 * - Mindanao
 */

export interface CityCoords {
  lat: number;
  lng: number;
}

// Master Philippine City/Municipality Coordinates Lookup
export const CITY_COORDINATES: Record<string, CityCoords> = {
  // Metro Manila
  "Pasay City": { lat: 14.5378, lng: 121.0014 },
  "Manila City": { lat: 14.5995, lng: 120.9842 },
  "Parañaque City": { lat: 14.4793, lng: 121.0198 },
  "Quezon City": { lat: 14.6760, lng: 121.0437 },
  "Taguig City": { lat: 14.5176, lng: 121.0509 },
  "Pasig City": { lat: 14.5764, lng: 121.0851 },
  "Mandaluyong City": { lat: 14.5794, lng: 121.0359 },
  "Muntinlupa City": { lat: 14.4081, lng: 121.0415 },
  "Navotas City": { lat: 14.6732, lng: 120.9350 },
  "Makati City": { lat: 14.5547, lng: 121.0244 },
  "San Juan City": { lat: 14.6019, lng: 121.0355 },
  "Marikina City": { lat: 14.6507, lng: 121.1029 },
  "Malabon City": { lat: 14.6625, lng: 120.9567 },
  "Las Piñas City": { lat: 14.4445, lng: 120.9939 },
  "Caloocan City": { lat: 14.6488, lng: 120.9723 },
  "Valenzuela City": { lat: 14.7011, lng: 120.9830 },

  // Luzon - Bulacan
  "Bocaue, Bulacan": { lat: 14.7978, lng: 120.9256 },
  "San Jose del Monte City, Bulacan": { lat: 14.8136, lng: 121.0453 },
  "Pandi, Bulacan": { lat: 14.8686, lng: 120.9728 },
  "Baliwag City, Bulacan": { lat: 14.9542, lng: 120.8986 },
  "San Ildefonso, Bulacan": { lat: 15.0789, lng: 120.9414 },
  "Balagtas, Bulacan": { lat: 14.8214, lng: 120.9083 },
  "Calumpit, Bulacan": { lat: 14.9167, lng: 120.7667 },
  "Pulilan, Bulacan": { lat: 14.9039, lng: 120.8497 },
  "Santa Maria, Bulacan": { lat: 14.8189, lng: 120.9589 },
  "Malolos City, Bulacan": { lat: 14.8437, lng: 120.8114 },
  "Guiguinto, Bulacan": { lat: 14.8322, lng: 120.8789 },
  "Marilao, Bulacan": { lat: 14.7578, lng: 120.9472 },
  "Norzagaray, Bulacan": { lat: 14.9133, lng: 121.0458 },
  "Bustos, Bulacan": { lat: 14.9564, lng: 120.9161 },
  "Plaridel, Bulacan": { lat: 14.8872, lng: 120.8581 },
  "San Miguel, Bulacan": { lat: 15.1436, lng: 120.9764 },

  // Luzon - Pampanga & Tarlac
  "Mabalacat City, Pampanga": { lat: 15.2235, lng: 120.5786 },
  "Lubao, Pampanga": { lat: 14.9406, lng: 120.5986 },
  "Angeles City, Pampanga": { lat: 15.1450, lng: 120.5887 },
  "San Fernando City, Pampanga": { lat: 15.0343, lng: 120.6848 },
  "Porac, Pampanga": { lat: 15.0717, lng: 120.5428 },
  "Minalin, Pampanga": { lat: 14.9708, lng: 120.7183 },
  "Floridablanca, Pampanga": { lat: 14.9744, lng: 120.5331 },
  "Apalit, Pampanga": { lat: 14.9483, lng: 120.7583 },
  "Santa Rita, Pampanga": { lat: 15.0008, lng: 120.6139 },
  "Mexico, Pampanga": { lat: 15.0642, lng: 120.7208 },

  "Capas, Tarlac": { lat: 15.3264, lng: 120.5908 },
  "Tarlac City, Tarlac": { lat: 15.4802, lng: 120.5979 },
  "La Paz, Tarlac": { lat: 15.4422, lng: 120.7289 },
  "Santa Ignacia, Tarlac": { lat: 15.6139, lng: 120.4378 },
  "Bamban, Tarlac": { lat: 15.2764, lng: 120.5694 },
  "Paniqui, Tarlac": { lat: 15.6661, lng: 120.5828 },
  "Gerona, Tarlac": { lat: 15.6050, lng: 120.5983 },
  "Victoria, Tarlac": { lat: 15.5772, lng: 120.6811 },
  "Camiling, Tarlac": { lat: 15.6881, lng: 120.4136 },

  // Luzon - Cavite & Laguna & Rizal & Quezon
  "General Trias City, Cavite": { lat: 14.3867, lng: 120.8808 },
  "Cavite City, Cavite": { lat: 14.4833, lng: 120.8967 },
  "Tanza, Cavite": { lat: 14.3606, lng: 120.8522 },
  "Silang, Cavite": { lat: 14.2308, lng: 120.9750 },
  "Dasmariñas City, Cavite": { lat: 14.3294, lng: 120.9367 },
  "Naic, Cavite": { lat: 14.3203, lng: 120.7689 },
  "Tagaytay City, Cavite": { lat: 14.1153, lng: 120.9621 },
  "Maragondon, Cavite": { lat: 14.2758, lng: 120.7389 },
  "Bacoor City, Cavite": { lat: 14.4611, lng: 120.9639 },
  "Indang, Cavite": { lat: 14.1953, lng: 120.8753 },
  "Alfonso, Cavite": { lat: 14.1378, lng: 120.8542 },
  "Imus City, Cavite": { lat: 14.4297, lng: 120.9367 },
  "Noveleta, Cavite": { lat: 14.4278, lng: 120.8814 },
  "Trece Martires City, Cavite": { lat: 14.2833, lng: 120.8667 },

  "Santa Rosa City, Laguna": { lat: 14.3122, lng: 121.1114 },
  "Biñan City, Laguna": { lat: 14.3328, lng: 121.0842 },
  "Santa Cruz, Laguna": { lat: 14.2800, lng: 121.4167 },
  "Paete, Laguna": { lat: 14.3653, lng: 121.5283 },
  "Calamba City, Laguna": { lat: 14.2117, lng: 121.1653 },
  "San Pedro City, Laguna": { lat: 14.3592, lng: 121.0150 },
  "San Juan, Laguna": { lat: 14.1833, lng: 121.4667 },
  "Lucban, Quezon": { lat: 14.1147, lng: 121.5561 },
  "Bay, Laguna": { lat: 14.1811, lng: 121.2858 },
  "Los Baños, Laguna": { lat: 14.1683, lng: 121.2425 },
  "Cabuyao City, Laguna": { lat: 14.2783, lng: 121.1250 },
  "Calauan, Laguna": { lat: 14.1481, lng: 121.3175 },
  "San Pablo City, Laguna": { lat: 14.0683, lng: 121.3253 },
  "Pakil, Laguna": { lat: 14.3800, lng: 121.4800 },
  "Pangil, Laguna": { lat: 14.4039, lng: 121.4681 },
  "Victoria, Laguna": { lat: 14.2289, lng: 121.3325 },

  "Lucena City, Quezon": { lat: 13.9317, lng: 121.6172 },
  "Polillo, Quezon": { lat: 14.7175, lng: 121.9392 },
  "Sariaya, Quezon": { lat: 13.9633, lng: 121.5256 },
  "Infanta, Quezon": { lat: 14.7461, lng: 121.6492 },
  "Tayabas City, Quezon": { lat: 14.0258, lng: 121.5939 },
  "Real, Quezon": { lat: 14.6617, lng: 121.6033 },

  "Cainta, Rizal": { lat: 14.5728, lng: 121.1206 },
  "Antipolo City, Rizal": { lat: 14.5844, lng: 121.1764 },
  "Taytay, Rizal": { lat: 14.5583, lng: 121.1333 },
  "Montalban (Rodriguez), Rizal": { lat: 14.7350, lng: 121.1400 },

  // Luzon - Bataan & Zambales & Pangasinan
  "Orani, Bataan": { lat: 14.8019, lng: 120.5369 },
  "Balanga City, Bataan": { lat: 14.6811, lng: 120.5408 },
  "Mariveles, Bataan": { lat: 14.4333, lng: 120.4833 },
  "Pilar, Bataan": { lat: 14.6644, lng: 120.5589 },
  "Limay, Bataan": { lat: 14.5619, lng: 120.5986 },
  "Hermosa, Bataan": { lat: 14.8322, lng: 120.5058 },
  "Dinalupihan, Bataan": { lat: 14.8767, lng: 120.4619 },
  "Orion, Bataan": { lat: 14.6200, lng: 120.5822 },

  "Iba, Zambales": { lat: 15.3283, lng: 119.9794 },
  "Olongapo City, Zambales": { lat: 14.8386, lng: 120.2842 },
  "Botolan, Zambales": { lat: 15.2894, lng: 120.0219 },
  "San Marcelino, Zambales": { lat: 14.9819, lng: 120.1558 },
  "San Felipe, Zambales": { lat: 15.0683, lng: 120.0686 },

  "Dagupan City, Pangasinan": { lat: 16.0433, lng: 120.3333 },
  "Urdaneta City, Pangasinan": { lat: 15.9761, lng: 120.5711 },
  "Bugallon, Pangasinan": { lat: 15.9556, lng: 120.2167 },
  "Alaminos City, Pangasinan": { lat: 16.1561, lng: 119.9808 },
  "Calasiao, Pangasinan": { lat: 16.0108, lng: 120.3608 },
  "San Nicolas, Pangasinan": { lat: 16.0719, lng: 120.7631 },
  "Mangatarem, Pangasinan": { lat: 15.7894, lng: 120.2972 },

  // Luzon - Ilocos Region & Cordillera & Cagayan Valley
  "Baguio City, Benguet": { lat: 16.4023, lng: 120.5960 },
  "Magsingal, Ilocos Sur": { lat: 17.6833, lng: 120.4167 },
  "Candon City, Ilocos Sur": { lat: 17.1925, lng: 120.4489 },
  "Vigan City, Ilocos Sur": { lat: 17.5747, lng: 120.3869 },
  "Bantay, Ilocos Sur": { lat: 17.5819, lng: 120.3886 },
  "Paoay, Ilocos Norte": { lat: 18.0617, lng: 120.5219 },
  "San Juan, La Union": { lat: 16.6789, lng: 120.3392 },
  "Bacnotan, La Union": { lat: 16.7186, lng: 120.3542 },
  "San Fernando City, La Union": { lat: 16.6158, lng: 120.3169 },
  "Piddig, Ilocos Norte": { lat: 18.1636, lng: 120.7061 },
  "Laoag City, Ilocos Norte": { lat: 18.1960, lng: 120.5927 },
  "Batac City, Ilocos Norte": { lat: 18.0556, lng: 120.5653 },
  "Bangued, Abra": { lat: 17.5964, lng: 120.6144 },
  "Bucay, Abra": { lat: 17.5369, lng: 120.7208 },
  "Tuguegarao City, Cagayan": { lat: 17.6131, lng: 121.7269 },
  "Cauayan City, Isabela": { lat: 16.9328, lng: 121.7725 },
  "Ilagan City, Isabela": { lat: 17.1478, lng: 121.8847 },
  "San Jose City, Nueva Ecija": { lat: 15.7925, lng: 120.9889 },
  "Cabanatuan City, Nueva Ecija": { lat: 15.4858, lng: 120.9667 },
  "Science City of Muñoz, Nueva Ecija": { lat: 15.7139, lng: 120.9028 },

  // Luzon - Bicol & Mindoro & Palawan
  "Pili, Camarines Sur": { lat: 13.5833, lng: 123.2833 },
  "Tigaon, Camarines Sur": { lat: 13.6394, lng: 123.4947 },
  "Legazpi City, Albay": { lat: 13.1391, lng: 123.7438 },
  "Sorsogon City, Sorsogon": { lat: 12.9742, lng: 124.0058 },
  "Puerto Princesa City, Palawan": { lat: 9.7392, lng: 118.7353 },
  "Bataraza, Palawan": { lat: 8.6500, lng: 117.6167 },
  "Busuanga, Palawan": { lat: 12.1667, lng: 119.9167 },
  "Narra, Palawan": { lat: 9.2711, lng: 118.3986 },
  "Coron, Palawan": { lat: 12.0000, lng: 120.2000 },
  "Batangas City, Batangas": { lat: 13.7567, lng: 121.0583 },
  "Santo Tomas City, Batangas": { lat: 14.1083, lng: 121.1417 },
  "Lipa City, Batangas": { lat: 13.9419, lng: 121.1631 },
  "Balayan, Batangas": { lat: 13.9372, lng: 120.7308 },
  "Bauan, Batangas": { lat: 13.7917, lng: 121.0083 },

  // Visayas
  "Tacloban City, Leyte": { lat: 11.2433, lng: 125.0047 },
  "Cebu City, Cebu": { lat: 10.3157, lng: 123.8854 },
  "Bacolod City, Negros Occidental": { lat: 10.6713, lng: 122.9511 },
  "Talisay City, Cebu": { lat: 10.2447, lng: 123.8486 },
  "Badian, Cebu": { lat: 9.8667, lng: 123.3917 },
  "San Carlos City, Negros Occidental": { lat: 10.4819, lng: 123.4181 },
  "San Jose de Buenavista, Antique": { lat: 10.7444, lng: 121.9442 },
  "Kabankalan City, Negros Occidental": { lat: 9.9917, lng: 122.8139 },
  "Iloilo City, Iloilo": { lat: 10.7202, lng: 122.5621 },
  "Malay, Aklan": { lat: 11.8986, lng: 121.9097 },
  "Bais City, Negros Oriental": { lat: 9.5911, lng: 123.1211 },
  "Tagbilaran City, Bohol": { lat: 9.6520, lng: 123.8580 },
  "Ilog, Negros Occidental": { lat: 10.0219, lng: 122.7239 },
  "Dumanjug, Cebu": { lat: 10.0583, lng: 123.4333 },
  "Ormoc City, Leyte": { lat: 11.0064, lng: 124.6075 },
  "Guiuan, Eastern Samar": { lat: 11.0319, lng: 125.7239 },
  "Isabela, Negros Occidental": { lat: 10.2039, lng: 122.9889 },
  "Danao City, Cebu": { lat: 10.5219, lng: 124.0258 },
  "Kananga, Leyte": { lat: 11.1833, lng: 124.5500 },
  "Silay City, Negros Occidental": { lat: 10.7972, lng: 122.9753 },
  "Enrique B. Magalona, Negros Occidental": { lat: 10.8981, lng: 123.0783 },
  "Panay, Capiz": { lat: 11.5542, lng: 122.7933 },
  "Dumaguete City, Negros Oriental": { lat: 9.3068, lng: 123.3080 },
  "Malabuyoc, Cebu": { lat: 9.6583, lng: 123.3333 },
  "Compostela, Cebu": { lat: 10.4564, lng: 124.0108 },
  "Tayasan, Negros Oriental": { lat: 9.9208, lng: 123.1611 },
  "Calatrava, Negros Occidental": { lat: 10.5989, lng: 123.4839 },
  "Passi City, Iloilo": { lat: 11.1072, lng: 122.6419 },
  "Samboan, Cebu": { lat: 9.5258, lng: 123.3108 },
  "Ronda, Cebu": { lat: 9.9972, lng: 123.4181 },
  "Minglanilla, Cebu": { lat: 10.2447, lng: 123.7961 },
  "Cadiz City, Negros Occidental": { lat: 10.9500, lng: 123.3083 },
  "Toledo City, Cebu": { lat: 10.3789, lng: 123.6386 },
  "Jordan, Guimaras": { lat: 10.5964, lng: 122.5881 },
  "Consolacion, Cebu": { lat: 10.3783, lng: 123.9558 },
  "Catarman, Northern Samar": { lat: 12.4989, lng: 124.6369 },
  "Santander, Cebu": { lat: 9.4208, lng: 123.3389 },
  "Sibalom, Antique": { lat: 10.7878, lng: 122.0150 },
  "Mandaue City, Cebu": { lat: 10.3328, lng: 123.9358 },
  "Carles, Iloilo": { lat: 11.5667, lng: 123.1667 },
  "Manapla, Negros Occidental": { lat: 10.9500, lng: 123.1167 },
  "Kalibo, Aklan": { lat: 11.7081, lng: 122.3644 },
  "San Miguel, Leyte": { lat: 11.3125, lng: 124.8319 },
  "Calbayog City, Samar": { lat: 12.0673, lng: 124.5952 },
  "Baybay City, Leyte": { lat: 10.6781, lng: 124.7981 },
  "Lapu-Lapu City, Cebu": { lat: 10.3122, lng: 123.9489 },
  "Pilar, Capiz": { lat: 11.4878, lng: 122.9972 },
  "Bogo City, Cebu": { lat: 11.0506, lng: 124.0050 },
  "Sagay City, Negros Occidental": { lat: 10.9000, lng: 123.4167 },
  "Maayon, Capiz": { lat: 11.3853, lng: 122.7844 },
  "Balete, Aklan": { lat: 11.5511, lng: 122.3789 },
  "Oslob, Cebu": { lat: 9.5186, lng: 123.4308 },
  "Moalboal, Cebu": { lat: 9.9508, lng: 123.4011 },

  // Mindanao
  "Gingoog City, Misamis Oriental": { lat: 8.8250, lng: 125.1017 },
  "Tubod, Lanao del Norte": { lat: 8.0561, lng: 123.7881 },
  "Cagayan De Oro City, Misamis Oriental": { lat: 8.4542, lng: 124.6319 },
  "Butuan City, Agusan del Norte": { lat: 8.9475, lng: 125.5406 },
  "Mambajao, Camiguin": { lat: 9.2481, lng: 124.7289 },
  "General Santos City, South Cotabato": { lat: 6.1164, lng: 125.1716 },
  "Davao City, Davao del Sur": { lat: 7.1907, lng: 125.4553 },
  "Bayugan City, Agusan del Sur": { lat: 8.7061, lng: 125.7508 },
  "Prosperidad, Agusan del Sur": { lat: 8.6019, lng: 125.9189 },
  "Baungon, Bukidnon": { lat: 8.3267, lng: 124.6942 },
  "General Luna, Surigao del Norte": { lat: 9.7828, lng: 126.1550 },
  "Valencia City, Bukidnon": { lat: 7.9069, lng: 125.0939 },
  "Kapalong, Davao del Norte": { lat: 7.5850, lng: 125.7039 },
  "Asuncion, Davao del Norte": { lat: 7.5458, lng: 125.7600 },
  "Claveria, Misamis Oriental": { lat: 8.6133, lng: 124.8939 },
  "Las Nieves, Agusan del Norte": { lat: 8.7369, lng: 125.6014 },
  "Nasipit, Agusan del Norte": { lat: 8.9839, lng: 125.3386 },
  "Tandag City, Surigao del Sur": { lat: 9.0833, lng: 126.1981 },
  "Surigao City, Surigao del Norte": { lat: 9.7892, lng: 125.4960 },
  "Kadingilan, Bukidnon": { lat: 7.5992, lng: 124.9083 },
  "Iligan City, Lanao del Norte": { lat: 8.2281, lng: 124.2453 },
  "Quezon, Bukidnon": { lat: 7.7300, lng: 125.1000 },
  "Cateel, Davao Oriental": { lat: 7.7919, lng: 126.4528 },
  "Claver, Surigao del Norte": { lat: 9.5739, lng: 125.7328 },
  "Koronadal City, South Cotabato": { lat: 6.5028, lng: 124.8469 },
  "Maramag, Bukidnon": { lat: 7.7608, lng: 125.0428 },
  "Panabo City, Davao del Norte": { lat: 7.3000, lng: 125.6833 },
  "Malaybalay City, Bukidnon": { lat: 8.1575, lng: 125.1278 },
  "Dipolog City, Zamboanga del Norte": { lat: 8.5883, lng: 123.3422 },
  "Ipil, Zamboanga Sibugay": { lat: 7.7819, lng: 122.5853 },
  "Pantukan, Davao de Oro": { lat: 7.1219, lng: 125.8942 },
  "Tagum City, Davao del Norte": { lat: 7.4478, lng: 125.8078 },
  "Mati City, Davao Oriental": { lat: 6.9556, lng: 126.2167 },
  "Zamboanga City, Zamboanga del Sur": { lat: 6.9214, lng: 122.0790 },
  "El Salvador City, Misamis Oriental": { lat: 8.5639, lng: 124.5161 },
  "San Isidro, Davao Oriental": { lat: 6.8333, lng: 126.0833 },
  "Esperanza, Agusan del Sur": { lat: 8.6808, lng: 125.6489 },
  "Santo Tomas, Davao del Norte": { lat: 7.5333, lng: 125.6167 },
  "Alicia, Zamboanga Sibugay": { lat: 7.5028, lng: 122.8378 },
  "Lopez Jaena, Misamis Occidental": { lat: 8.3583, lng: 123.7611 },
  "Esperanza, Sultan Kudarat": { lat: 6.6431, lng: 124.5261 },
  "Samal City, Davao del Norte": { lat: 7.0722, lng: 125.7111 },
  "Hinatuan, Surigao del Sur": { lat: 8.3683, lng: 126.3364 },
  "Sindangan, Zamboanga del Norte": { lat: 8.2389, lng: 122.9972 },
  "Bagumbayan, Sultan Kudarat": { lat: 6.5333, lng: 124.5667 },
  "T'boli, South Cotabato": { lat: 6.2208, lng: 124.8219 },
  "Kidapawan City, Cotabato": { lat: 7.0083, lng: 125.0889 },
  "Ozamiz City, Misamis Occidental": { lat: 8.1481, lng: 123.8413 },
  "Cotabato City, South Cotabato": { lat: 7.2236, lng: 124.2462 }
};

export interface PerformanceRecord {
  cityName: string;
  regionGroup: 'Metro Manila' | 'Luzon' | 'Visayas' | 'Mindanao';
  coords: CityCoords;
}

export interface OPMArtistData {
  id: string;
  name: string;
  type: 'Group' | 'Solo';
  metroManila: string[];
  luzon: string[];
  visayas: string[];
  mindanao: string[];
  totalPerformances: number;
}

export const OPM_PERFORMING_ARTISTS: OPMArtistData[] = [
  {
    id: "bini",
    name: "BINI",
    type: "Group",
    metroManila: ["Pasay City", "Manila City", "Parañaque City", "Quezon City", "Taguig City"],
    luzon: ["Bocaue, Bulacan", "Pili, Camarines Sur"],
    visayas: ["Tacloban City, Leyte", "Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 9
  },
  {
    id: "ben-and-ben",
    name: "Ben and Ben",
    type: "Group",
    metroManila: ["Taguig City", "Pasay City", "Quezon City", "Pasig City", "Parañaque City", "Mandaluyong City", "Manila City", "Muntinlupa City"],
    luzon: ["Baguio City, Benguet", "San Jose del Monte City, Bulacan", "Puerto Princesa City, Palawan", "Mabalacat City, Pampanga", "San Jose City, Nueva Ecija", "Pandi, Bulacan", "General Trias City, Cavite", "Bangued, Abra"],
    visayas: ["Bacolod City, Negros Occidental", "Talisay City, Cebu", "Badian, Cebu", "San Carlos City, Negros Occidental", "San Jose de Buenavista, Antique", "Kabankalan City, Negros Occidental", "Iloilo City, Iloilo", "Cebu City, Cebu"],
    mindanao: ["Gingoog City, Misamis Oriental", "Tubod, Lanao del Norte"],
    totalPerformances: 26
  },
  {
    id: "cup-of-joe",
    name: "Cup of Joe",
    type: "Group",
    metroManila: ["Quezon City", "Navotas City", "Mandaluyong City", "Parañaque City", "Pasig City", "Makati City", "Pasay City"],
    luzon: ["Lucena City, Quezon", "Bocaue, Bulacan", "San Juan, La Union", "Santa Rosa City, Laguna", "Baguio City, Benguet"],
    visayas: ["Bacolod City, Negros Occidental", "Iloilo City, Iloilo", "Cebu City, Cebu", "Tacloban City, Leyte", "Kabankalan City, Negros Occidental"],
    mindanao: ["Cagayan De Oro City, Misamis Oriental", "Butuan City, Agusan del Norte"],
    totalPerformances: 19
  },
  {
    id: "parokya-ni-edgar",
    name: "Parokya Ni Edgar",
    type: "Group",
    metroManila: ["Pasay City", "Pasig City", "Quezon City", "Parañaque City", "Taguig City", "Makati City"],
    luzon: ["Orani, Bataan", "Legazpi City, Albay", "Polillo, Quezon", "Puerto Princesa City, Palawan", "Mabalacat City, Pampanga", "Biñan City, Laguna", "Lubao, Pampanga", "Vigan City, Ilocos Sur", "Balanga City, Bataan"],
    visayas: ["Malay, Aklan", "Iloilo City, Iloilo", "Cebu City, Cebu", "Bacolod City, Negros Occidental"],
    mindanao: ["Mambajao, Camiguin", "General Santos City, South Cotabato", "Davao City, Davao del Sur"],
    totalPerformances: 22
  },
  {
    id: "sb19",
    name: "SB19",
    type: "Group",
    metroManila: ["Parañaque City", "Taguig City", "Pasay City", "Quezon City", "Makati City"],
    luzon: ["Mabalacat City, Pampanga"],
    visayas: ["Cebu City, Cebu", "Bais City, Negros Oriental"],
    mindanao: [],
    totalPerformances: 8
  },
  {
    id: "lola-amour",
    name: "Lola Amour",
    type: "Group",
    metroManila: ["Quezon City", "Taguig City", "Mandaluyong City", "Parañaque City", "Makati City", "San Juan City", "Pasig City", "Pasay City", "Manila City"],
    luzon: ["Sorsogon City, Sorsogon", "Baguio City, Benguet", "Batangas City, Batangas", "Santa Cruz, Laguna", "Mabalacat City, Pampanga", "Cavite City, Cavite", "Mariveles, Bataan", "Tuguegarao City, Cagayan"],
    visayas: ["Tagbilaran City, Bohol", "Cebu City, Cebu", "Kabankalan City, Negros Occidental"],
    mindanao: ["Davao City, Davao del Sur"],
    totalPerformances: 21
  },
  {
    id: "flow-g",
    name: "Flow G",
    type: "Solo",
    metroManila: ["Pasay City", "Manila City", "Quezon City", "Pasig City", "Taguig City", "Muntinlupa City", "Mandaluyong City"],
    luzon: ["Orani, Bataan", "Limay, Bataan", "San Jose del Monte City, Bulacan", "Santo Tomas City, Batangas", "Tanza, Cavite", "Santa Rosa City, Laguna", "Tigaon, Camarines Sur", "Puerto Princesa City, Palawan", "Dagupan City, Pangasinan", "Lubao, Pampanga", "Tarlac City, Tarlac", "Mabalacat City, Pampanga", "Silang, Cavite"],
    visayas: ["Bacolod City, Negros Occidental", "Dumanjug, Cebu", "Cebu City, Cebu", "Iloilo City, Iloilo", "Ormoc City, Leyte"],
    mindanao: ["General Santos City, South Cotabato", "Bayugan City, Agusan del Sur", "Davao City, Davao del Sur"],
    totalPerformances: 28
  },
  {
    id: "mayonnaise",
    name: "Mayonnaise",
    type: "Group",
    metroManila: ["Taguig City", "Manila City", "Pasig City", "Mandaluyong City", "Makati City", "Marikina City", "Muntinlupa City", "Quezon City", "Las Piñas City", "Parañaque City", "Navotas City", "Pasay City", "San Juan City", "Caloocan City"],
    luzon: ["Santa Rosa City, Laguna", "Dasmariñas City, Cavite", "Naic, Cavite", "Angeles City, Pampanga", "Batangas City, Batangas", "San Fernando City, La Union", "Silang, Cavite", "Baguio City, Benguet", "Lipa City, Batangas", "Tagaytay City, Cavite", "Paete, Laguna", "Cainta, Rizal", "General Trias City, Cavite", "Sariaya, Quezon", "Baliwag City, Bulacan", "Maragondon, Cavite", "Calamba City, Laguna", "Porac, Pampanga", "San Pedro City, Laguna", "Santa Cruz, Laguna", "San Juan, Laguna", "Balanga City, Bataan", "Lucban, Quezon", "Bocaue, Bulacan", "Iba, Zambales", "Olongapo City, Zambales", "Pilar, Bataan", "San Ildefonso, Bulacan", "Minalin, Pampanga"],
    visayas: ["Guiuan, Eastern Samar", "Isabela, Negros Occidental", "Danao City, Cebu", "Kananga, Leyte", "Silay City, Negros Occidental", "Panay, Capiz"],
    mindanao: ["Prosperidad, Agusan del Sur", "Gingoog City, Misamis Oriental", "Davao City, Davao del Sur"],
    totalPerformances: 52
  },
  {
    id: "sponge-cola",
    name: "Sponge Cola",
    type: "Group",
    metroManila: ["Quezon City", "Pasig City", "Makati City", "Mandaluyong City", "Marikina City", "Malabon City", "Pasay City", "Muntinlupa City", "Taguig City", "San Juan City"],
    luzon: ["Lipa City, Batangas", "Baguio City, Benguet", "Bacnotan, La Union", "Balagtas, Bulacan", "Silang, Cavite", "Calumpit, Bulacan", "Pili, Camarines Sur", "Botolan, Zambales", "Dagupan City, Pangasinan", "Cabanatuan City, Nueva Ecija", "Talavera, Nueva Ecija", "Antipolo City, Rizal", "La Paz, Tarlac", "Pulilan, Bulacan", "Mariveles, Bataan", "Bangued, Abra", "Sorsogon City, Sorsogon", "Alfonso, Cavite", "Busuanga, Palawan", "Bocaue, Bulacan", "Gapan City, Nueva Ecija"],
    visayas: ["Malay, Aklan", "Dumaguete City, Negros Oriental", "Iloilo City, Iloilo", "Malabuyoc, Cebu", "Compostela, Cebu", "Tayasan, Negros Oriental", "Cebu City, Cebu", "Calatrava, Negros Occidental"],
    mindanao: ["Baungon, Bukidnon", "General Luna, Surigao del Norte", "Mambajao, Camiguin", "Valencia City, Bukidnon", "Kapalong, Davao del Norte", "Asuncion, Davao del Norte", "Claveria, Misamis Oriental", "Las Nieves, Agusan del Norte"],
    totalPerformances: 47
  },
  {
    id: "zack-tabudlo",
    name: "Zack Tabudlo",
    type: "Solo",
    metroManila: ["Quezon City", "Parañaque City", "Marikina City", "Manila City", "Pasig City"],
    luzon: ["Bocaue, Bulacan", "San Marcelino, Zambales"],
    visayas: ["Iloilo City, Iloilo", "Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 9
  },
  {
    id: "december-avenue",
    name: "December Avenue",
    type: "Group",
    metroManila: ["Parañaque City", "Makati City", "Pasig City", "Pasay City", "Marikina City", "Quezon City", "Muntinlupa City"],
    luzon: ["Infanta, Quezon", "Bay, Laguna", "Legazpi City, Albay", "Limay, Bataan", "Santa Rosa City, Laguna", "Bataraza, Palawan", "Santa Cruz, Laguna", "Hermosa, Bataan", "Urdaneta City, Pangasinan", "Tagaytay City, Cavite", "Piddig, Ilocos Norte", "Baliwag City, Bulacan", "Bacoor City, Cavite", "Indang, Cavite", "Naic, Cavite"],
    visayas: ["Passi City, Iloilo", "Bacolod City, Negros Occidental", "Samboan, Cebu", "Ronda, Cebu", "Danao City, Cebu", "Dumaguete City, Negros Oriental", "Minglanilla, Cebu", "Cadiz City, Negros Occidental", "Cebu City, Cebu", "Toledo City, Cebu", "Jordan, Guimaras", "Iloilo City, Iloilo"],
    mindanao: ["General Santos City, South Cotabato", "Nasipit, Agusan del Norte", "Tandag City, Surigao del Sur", "Surigao City, Surigao del Norte", "Kadingilan, Bukidnon", "Davao City, Davao del Sur", "Iligan City, Lanao del Norte"],
    totalPerformances: 41
  },
  {
    id: "moira-dela-torre",
    name: "Moira Dela Torre",
    type: "Solo",
    metroManila: ["Quezon City", "Mandaluyong City", "Pasig City", "San Juan City"],
    luzon: ["Bocaue, Bulacan", "Angeles City, Pampanga"],
    visayas: ["Jordan, Guimaras"],
    mindanao: [],
    totalPerformances: 7
  },
  {
    id: "arthur-nery",
    name: "Arthur Nery",
    type: "Solo",
    metroManila: ["Parañaque City", "Quezon City"],
    luzon: ["Capas, Tarlac"],
    visayas: ["Tacloban City, Leyte", "Tagbilaran City, Bohol"],
    mindanao: [],
    totalPerformances: 5
  },
  {
    id: "kamikazee",
    name: "Kamikazee",
    type: "Group",
    metroManila: ["Pasig City", "Quezon City", "Makati City", "Pasay City"],
    luzon: ["San Juan, La Union", "Bacnotan, La Union", "Cainta, Rizal"],
    visayas: ["Tacloban City, Leyte", "Jordan, Guimaras", "Cadiz City, Negros Occidental"],
    mindanao: ["Davao City, Davao del Sur", "Quezon, Bukidnon"],
    totalPerformances: 12
  },
  {
    id: "the-juans",
    name: "The Juans",
    type: "Group",
    metroManila: ["Quezon City", "Pasay City", "Manila City", "Pasig City", "Taguig City", "Malabon City", "Parañaque City"],
    luzon: ["Silang, Cavite", "Dasmariñas City, Cavite", "Tuguegarao City, Cagayan", "Santa Rosa City, Laguna", "Dagupan City, Pangasinan", "Tarlac City, Tarlac", "Angeles City, Pampanga", "Candon City, Ilocos Sur", "Calamba City, Laguna", "San Fernando City, La Union", "Bangued, Abra", "Floridablanca, Pampanga", "Mabalacat City, Pampanga", "Cabanatuan City, Nueva Ecija", "Urdaneta City, Pangasinan"],
    visayas: ["Passi City, Iloilo", "Consolacion, Cebu", "Catarman, Northern Samar", "Tacloban City, Leyte", "Santander, Cebu", "Minglanilla, Cebu", "Cebu City, Cebu"],
    mindanao: ["Cateel, Davao Oriental", "Claver, Surigao del Norte", "Koronadal City, South Cotabato", "Davao City, Davao del Sur", "Maramag, Bukidnon", "Panabo City, Davao del Norte", "Bayugan City, Agusan del Sur", "Butuan City, Agusan del Norte"],
    totalPerformances: 37
  },
  {
    id: "over-october",
    name: "Over October",
    type: "Group",
    metroManila: ["Quezon City", "Makati City", "Pasay City", "Manila City", "San Juan City", "Pasig City", "Taguig City", "Parañaque City", "Mandaluyong City"],
    luzon: ["Biñan City, Laguna", "Lucena City, Quezon", "Bacnotan, La Union", "Dagupan City, Pangasinan", "Santa Cruz, Laguna", "Lucban, Quezon", "Lubao, Pampanga", "Bocaue, Bulacan", "Cauayan City, Isabela", "San Fernando City, La Union", "Santa Maria, Bulacan", "Tarlac City, Tarlac", "Sorsogon City, Sorsogon", "San Pedro City, Laguna", "Batangas City, Batangas"],
    visayas: ["Sibalom, Antique", "Iloilo City, Iloilo"],
    mindanao: ["Cagayan de Oro City, Misamis Oriental", "General Santos City, South Cotabato", "Malaybalay City, Bukidnon", "Davao City, Davao del Sur"],
    totalPerformances: 30
  },
  {
    id: "kz-tandingan",
    name: "KZ Tandingan",
    type: "Solo",
    metroManila: ["Quezon City", "Pasay City", "Pasig City", "Taguig City"],
    luzon: ["Tuguegarao City, Cagayan", "Santa Rosa City, Laguna", "Baguio City, Benguet"],
    visayas: ["Cebu City, Cebu", "Kabankalan City, Negros Occidental", "Bacolod City, Negros Occidental", "Mandaue City, Cebu"],
    mindanao: ["Davao City, Davao del Sur", "Cagayan de Oro City, Misamis Oriental"],
    totalPerformances: 13
  },
  {
    id: "tj-monterde",
    name: "TJ Monterde",
    type: "Solo",
    metroManila: ["Pasay City", "Quezon City", "Pasig City", "Taguig City"],
    luzon: ["Santa Rosa City, Laguna", "Baguio City, Benguet", "Laoag City, Ilocos Norte", "La Paz, Tarlac", "Tarlac City, Tarlac", "Candon City, Ilocos Sur"],
    visayas: ["Cebu City, Cebu", "Kabankalan City, Negros Occidental", "Bacolod City, Negros Occidental", "Mandaue City, Cebu"],
    mindanao: ["Cagayan de Oro City, Misamis Oriental", "Davao City, Davao del Sur"],
    totalPerformances: 16
  },
  {
    id: "sunkissed-lola",
    name: "Sunkissed Lola",
    type: "Group",
    metroManila: ["Taguig City", "Quezon City", "Manila City", "Marikina City", "Muntinlupa City", "Pasig City", "San Juan City"],
    luzon: ["Calamba City, Laguna", "Pilar, Bataan", "Bacoor City, Cavite", "Tigaon, Camarines Sur", "Capas, Tarlac", "Bataraza, Palawan", "Olongapo City, Zambales", "Cauayan City, Isabela", "Bauan, Batangas", "Baguio City, Benguet", "Bocaue, Bulacan", "Dasmariñas City, Cavite", "Indang, Cavite"],
    visayas: ["Carles, Iloilo", "Sibalom, Antique"],
    mindanao: ["Dipolog City, Zamboanga del Norte", "Prosperidad, Agusan del Sur"],
    totalPerformances: 24
  },
  {
    id: "dionela",
    name: "Dionela",
    type: "Solo",
    metroManila: ["Pasig City", "Quezon City", "Taguig City", "Parañaque City"],
    luzon: ["Sorsogon City, Sorsogon", "Calamba City, Laguna", "Lubao, Pampanga", "Baguio City, Benguet", "Vigan City, Ilocos Sur"],
    visayas: ["Tacloban City, Leyte"],
    mindanao: ["Tubod, Lanao del Norte", "Gingoog City, Misamis Oriental", "Davao City, Davao del Sur", "Ipil, Zamboanga Sibugay"],
    totalPerformances: 14
  },
  {
    id: "adie",
    name: "Adie",
    type: "Solo",
    metroManila: ["Pasay City", "Quezon City", "Parañaque City"],
    luzon: ["Tagaytay City, Cavite", "Antipolo City, Rizal"],
    visayas: ["Tacloban City, Leyte", "Dumaguete City, Negros Oriental"],
    mindanao: [],
    totalPerformances: 7
  },
  {
    id: "rico-blanco",
    name: "Rico Blanco",
    type: "Solo",
    metroManila: ["Pasig City", "Quezon City", "Pasay City"],
    luzon: ["Noveleta, Cavite", "Lubao, Pampanga"],
    visayas: ["Manapla, Negros Occidental", "Calatrava, Negros Occidental", "Cebu City, Cebu"],
    mindanao: ["Iligan City, Lanao del Norte", "Butuan City, Agusan del Norte", "Pantukan, Davao de Oro", "Cagayan de Oro City, Misamis Oriental", "Ipil, Zamboanga Sibugay"],
    totalPerformances: 13
  },
  {
    id: "skusta-clee",
    name: "Skusta Clee",
    type: "Solo",
    metroManila: ["Quezon City", "Pasig City"],
    luzon: ["Trece Martires City, Cavite", "Narra, Palawan", "San Jose del Monte City, Bulacan", "Pilar, Bataan", "Tarlac City, Tarlac", "Silang, Cavite"],
    visayas: ["Bacolod City, Negros Occidental", "Dumanjug, Cebu"],
    mindanao: ["General Santos City, South Cotabato"],
    totalPerformances: 11
  },
  {
    id: "iv-of-spades",
    name: "IV of Spades",
    type: "Group",
    metroManila: ["Pasay City", "Muntinlupa City", "Makati City", "Quezon City", "Pasig City", "Mandaluyong City", "San Juan City"],
    luzon: ["Baguio City, Benguet", "Santa Rosa City, Laguna", "Pili, Camarines Sur", "Mabalacat City, Pampanga", "Dagupan City, Pangasinan", "Bocaue, Bulacan", "Dasmariñas City, Cavite", "Angeles City, Pampanga", "Lubao, Pampanga"],
    visayas: ["Cebu City, Cebu", "Kalibo, Aklan", "Iloilo City, Iloilo"],
    mindanao: ["Butuan City, Agusan del Norte", "Cagayan de Oro City, Misamis Oriental", "Davao City, Davao del Sur"],
    totalPerformances: 22
  },
  {
    id: "dilaw",
    name: "Dilaw",
    type: "Group",
    metroManila: ["Parañaque City", "Manila City", "Quezon City", "Pasay City", "Mandaluyong City", "Muntinlupa City", "Makati City", "Pasig City", "Taguig City", "Marikina City"],
    luzon: ["Angeles City, Pampanga", "Malolos City, Bulacan", "Imus City, Cavite", "Pili, Camarines Sur", "Baguio City, Benguet", "San Fernando City, Pampanga", "Bocaue, Bulacan", "Tarlac City, Tarlac", "Dinalupihan, Bataan", "Science City of Muñoz, Nueva Ecija"],
    visayas: ["San Miguel, Leyte", "Kalibo, Aklan", "Calbayog City, Samar"],
    mindanao: ["Butuan City, Agusan del Norte"],
    totalPerformances: 24
  },
  {
    id: "fitterkarma",
    name: "fitterkarma",
    type: "Group",
    metroManila: ["Manila City", "Mandaluyong City", "Quezon City", "Pasig City", "Pasay City", "Makati City", "Taguig City", "San Juan City", "Las Piñas City", "Muntinlupa City", "Marikina City"],
    luzon: ["Puerto Princesa City, Palawan", "Santa Rosa City, Laguna", "Bucay, Abra", "Candon City, Ilocos Sur", "Trece Martires City, Cavite", "Naga City, Camarines Sur", "Daraga, Albay", "Orani, Bataan", "Angeles City, Pampanga", "Baguio City, Benguet", "Calasiao, Pangasinan", "Cabuyao City, Laguna", "Santo Tomas City, Batangas", "Lucban, Quezon", "Calauan, Laguna", "Urdaneta City, Pangasinan", "Santa Maria, Bulacan", "Paniqui, Tarlac", "Biñan City, Laguna", "San Fernando City, La Union", "Los Baños, Laguna", "Bantay, Ilocos Sur", "Taytay, Rizal"],
    visayas: ["Cebu City, Cebu", "Bacolod City, Negros Occidental", "Iloilo City, Iloilo", "Tacloban City, Leyte"],
    mindanao: ["Davao City, Davao del Sur", "Cagayan de Oro City, Misamis Oriental", "General Santos City, South Cotabato", "Surigao City, Surigao del Norte"],
    totalPerformances: 42
  },
  {
    id: "mrld",
    name: "mrld",
    type: "Solo",
    metroManila: [],
    luzon: ["Legazpi City, Albay", "Angeles City, Pampanga", "Los Baños, Laguna"],
    visayas: ["Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 4
  },
  {
    id: "amiel-sol",
    name: "Amiel Sol",
    type: "Solo",
    metroManila: ["Quezon City", "Manila City", "Pasig City", "Mandaluyong City", "Pasay City", "Parañaque City", "Taguig City", "Valenzuela City", "Makati City"],
    luzon: ["Pangil, Laguna", "Olongapo City, Zambales", "Camiling, Tarlac", "Baguio City, Benguet", "Dasmariñas City, Cavite", "Lipa City, Batangas", "Mariveles, Bataan", "General Trias City, Cavite", "Montalban (Rodriguez), Rizal", "Angeles City, Pampanga", "Lubao, Pampanga"],
    visayas: ["Kalibo, Aklan", "Dumaguete City, Negros Oriental", "Baybay City, Leyte"],
    mindanao: ["Davao City, Davao del Sur"],
    totalPerformances: 24
  },
  {
    id: "toneejay",
    name: "TONEEJAY",
    type: "Solo",
    metroManila: ["Quezon City", "Pasig City"],
    luzon: ["Imus City, Cavite"],
    visayas: [],
    mindanao: [],
    totalPerformances: 3
  },
  {
    id: "rob-deniel",
    name: "Rob Deniel",
    type: "Solo",
    metroManila: ["Quezon City", "Marikina City", "San Juan City", "Manila City"],
    luzon: ["Pakil, Laguna"],
    visayas: ["Badian, Cebu", "Ormoc City, Leyte", "Iloilo City, Iloilo"],
    mindanao: ["Tandag City, Surigao del Sur", "Cagayan de Oro City, Misamis Oriental", "Mati City, Davao Oriental", "Davao City, Davao del Sur"],
    totalPerformances: 12
  },
  {
    id: "the-ridleys",
    name: "The Ridleys",
    type: "Group",
    metroManila: ["Quezon City", "Manila City", "Mandaluyong City", "San Juan City", "Pasig City", "Makati City", "Caloocan City"],
    luzon: ["Tagaytay City, Cavite", "Baguio City, Benguet", "Legazpi City, Albay", "Cabanatuan City, Nueva Ecija"],
    visayas: ["Iloilo City, Iloilo"],
    mindanao: ["Zamboanga City, Zamboanga del Sur", "Davao City, Davao del Sur"],
    totalPerformances: 14
  },
  {
    id: "udd",
    name: "UDD",
    type: "Group",
    metroManila: ["Quezon City", "Pasay City", "Makati City", "Pasig City", "Taguig City", "Las Piñas City", "Muntinlupa City"],
    luzon: ["Santa Rosa City, Laguna", "Alaminos City, Pangasinan", "Cabuyao City, Laguna", "Dinalupihan, Bataan"],
    visayas: ["Tacloban City, Leyte"],
    mindanao: [],
    totalPerformances: 12
  },
  {
    id: "munimuni",
    name: "Munimuni",
    type: "Group",
    metroManila: ["Quezon City", "Mandaluyong City", "Pasig City", "Malabon City", "Makati City"],
    luzon: [],
    visayas: [],
    mindanao: [],
    totalPerformances: 5
  },
  {
    id: "nobita",
    name: "NOBITA",
    type: "Group",
    metroManila: ["Pasay City", "Quezon City", "Marikina City", "San Juan City", "Makati City", "Mandaluyong City", "Manila City", "Pasig City", "Taguig City"],
    luzon: ["Victoria, Laguna", "San Pablo City, Laguna", "Paete, Laguna", "San Leonardo, Nueva Ecija", "Bocaue, Bulacan", "Bauan, Batangas", "San Pedro City, Laguna", "San Fernando City, Pampanga", "Infanta, Quezon", "Tarlac City, Tarlac", "Silang, Cavite", "Lipa City, Batangas", "Batangas City, Batangas", "Cainta, Rizal", "Tuguegarao City, Cagayan", "Baliwag City, Bulacan", "Bamban, Tarlac", "Balayan, Batangas"],
    visayas: ["Lapu-Lapu City, Cebu", "Pilar, Capiz", "Bogo City, Cebu", "Ormoc City, Leyte", "Sagay City, Negros Occidental"],
    mindanao: ["Tubod, Lanao del Norte", "El Salvador City, Misamis Oriental", "San Isidro, Davao Oriental"],
    totalPerformances: 35
  },
  {
    id: "janine-berdin",
    name: "Janine Berdin",
    type: "Solo",
    metroManila: ["Quezon City", "Pasay City", "San Juan City", "Makati City"],
    luzon: ["Angeles City, Pampanga", "Baguio City, Benguet"],
    visayas: ["Balete, Aklan"],
    mindanao: ["Mambajao, Camiguin"],
    totalPerformances: 8
  },
  {
    id: "clara-benin",
    name: "Clara Benin",
    type: "Solo",
    metroManila: ["Quezon City", "Manila City", "Taguig City", "San Juan City", "Muntinlupa City", "Caloocan City", "Makati City", "Parañaque City", "Mandaluyong City", "Pasig City"],
    luzon: ["Baguio City, Benguet", "General Trias City, Cavite", "Guiguinto, Bulacan"],
    visayas: ["Silay City, Negros Occidental"],
    mindanao: [],
    totalPerformances: 14
  },
  {
    id: "bgyo",
    name: "BGYO",
    type: "Group",
    metroManila: ["Quezon City", "Muntinlupa City", "Pasay City", "Las Piñas City"],
    luzon: ["San Fernando City, Pampanga", "Santo Tomas City, Batangas", "San Fernando City, La Union", "Baguio City, Benguet"],
    visayas: [],
    mindanao: [],
    totalPerformances: 8
  },
  {
    id: "g22",
    name: "G22",
    type: "Group",
    metroManila: ["Pasay City", "Quezon City", "Caloocan City", "Makati City", "Manila City"],
    luzon: ["Bacnotan, La Union", "Candon City, Ilocos Sur", "Ilagan City, Isabela"],
    visayas: ["Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 9
  },
  {
    id: "kaia",
    name: "KAIA",
    type: "Group",
    metroManila: ["Quezon City", "Muntinlupa City", "Manila City", "Parañaque City"],
    luzon: [],
    visayas: [],
    mindanao: [],
    totalPerformances: 4
  },
  {
    id: "any-names-okay",
    name: "Any Name's Okay",
    type: "Group",
    metroManila: ["Mandaluyong City", "Quezon City", "Pasig City"],
    luzon: ["Baguio City, Benguet"],
    visayas: [],
    mindanao: [],
    totalPerformances: 4
  },
  {
    id: "orange-and-lemons",
    name: "Orange & Lemons",
    type: "Group",
    metroManila: ["Muntinlupa City", "Quezon City", "Makati City", "Mandaluyong City", "Manila City", "Parañaque City", "Marikina City", "Pasig City", "Caloocan City", "Las Piñas City", "Pasay City", "San Juan City", "Malabon City"],
    luzon: ["Cavite City, Cavite", "Taytay, Rizal", "Malolos City, Bulacan", "Lipa City, Batangas", "Norzagaray, Bulacan", "Gerona, Tarlac", "Bacnotan, La Union", "Naga City, Camarines Sur", "Victoria, Tarlac", "Basista, Pangasinan", "Magallanes, Cavite", "Bustos, Bulacan", "Bangar, La Union", "Alaminos City, Pangasinan", "Tuguegarao City, Cagayan", "San Nicolas, Batangas", "Olongapo City, Zambales"],
    visayas: ["Balete, Aklan", "Jaro, Leyte", "Guimbal, Iloilo", "Mayorga, Leyte", "Malabuyoc, Cebu", "Trinidad, Bohol", "Limasawa, Southern Leyte", "Sogod, Southern Leyte", "Maasin City, Southern Leyte", "Baybay City, Leyte", "Calbayog City, Samar", "Bacolod City, Negros Occidental", "Iloilo City, Iloilo", "San Jose de Buenavista, Antique"],
    mindanao: ["Tagum City, Davao del Norte", "Prosperidad, Agusan del Sur", "Esperanza, Agusan del Sur", "Santo Tomas, Davao del Norte", "Alicia, Zamboanga Sibugay", "Lopez Jaena, Misamis Occidental", "Esperanza, Sultan Kudarat"],
    totalPerformances: 51
  },
  {
    id: "i-belong-to-the-zoo",
    name: "I Belong to the Zoo",
    type: "Solo",
    metroManila: ["Quezon City", "Mandaluyong City", "Pasig City", "Manila City"],
    luzon: ["Baguio City, Benguet", "Bacoor City, Cavite"],
    visayas: ["San Carlos City, Negros Occidental", "Jordan, Guimaras", "Enrique B. Magalona, Negros Occidental"],
    mindanao: ["Samal City, Davao del Norte", "Hinatuan, Surigao del Sur"],
    totalPerformances: 11
  },
  {
    id: "autotelic",
    name: "Autotelic",
    type: "Group",
    metroManila: ["Quezon City", "Mandaluyong City", "Taguig City", "Pasig City", "Parañaque City", "Marikina City", "Makati City", "Muntinlupa City", "Manila City"],
    luzon: ["Bustos, Bulacan", "Marilao, Bulacan", "Tuguegarao City, Cagayan", "Silang, Cavite", "Santa Rosa City, Laguna", "Angeles City, Pampanga", "General Trias City, Cavite", "San Juan, La Union", "San Pablo City, Laguna", "Guiguinto, Bulacan", "Dasmariñas City, Cavite"],
    visayas: [],
    mindanao: [],
    totalPerformances: 20
  },
  {
    id: "sud",
    name: "SUD",
    type: "Group",
    metroManila: ["Makati City", "Taguig City", "Quezon City", "Manila City", "Las Piñas City", "Marikina City"],
    luzon: ["Bacnotan, La Union", "Calamba City, Laguna", "Indang, Cavite", "General Trias City, Cavite", "Santa Rosa City, Laguna"],
    visayas: [],
    mindanao: ["Maramag, Bukidnon"],
    totalPerformances: 12
  },
  {
    id: "hale",
    name: "Hale",
    type: "Group",
    metroManila: ["Pasig City", "Muntinlupa City", "Parañaque City", "Marikina City", "Manila City", "Makati City", "Quezon City", "Taguig City", "Pasay City", "Las Piñas City", "Malabon City"],
    luzon: ["San Juan, La Union", "General Trias City, Cavite", "Bacnotan, La Union", "Baguio City, Benguet", "Dasmariñas City, Cavite", "Alfonso, Cavite", "Angeles City, Pampanga"],
    visayas: ["Cadiz City, Negros Occidental", "Oslob, Cebu"],
    mindanao: ["Sindangan, Zamboanga del Norte", "Bagumbayan, Sultan Kudarat", "Tandag City, Surigao del Sur", "T'boli, South Cotabato", "Kidapawan City, Cotabato"],
    totalPerformances: 25
  },
  {
    id: "syd-hartha",
    name: "Syd Hartha",
    type: "Solo",
    metroManila: ["Parañaque City", "Quezon City", "Mandaluyong City", "Muntinlupa City", "Pasig City", "Marikina City"],
    luzon: ["San Fernando City, Pampanga", "San Felipe, Zambales"],
    visayas: ["Mandaue City, Cebu"],
    mindanao: [],
    totalPerformances: 9
  },
  {
    id: "angela-ken",
    name: "Angela Ken",
    type: "Solo",
    metroManila: ["Quezon City", "Pasay City", "San Juan City", "Muntinlupa City", "Manila City", "Las Piñas City", "Taguig City", "Pasig City", "Malabon City"],
    luzon: ["Baguio City, Benguet", "Orani, Bataan", "General Trias City, Cavite", "Los Baños, Laguna", "Cabuyao City, Laguna", "Science City of Muñoz, Nueva Ecija", "Dasmariñas City, Cavite", "Baliwag City, Bulacan", "San Fernando City, Pampanga", "Cauayan City, Isabela", "Bocaue, Bulacan", "Angeles City, Pampanga", "Santa Rosa City, Laguna"],
    visayas: ["Malay, Aklan"],
    mindanao: ["Cagayan de Oro City, Misamis Oriental", "Koronadal City, South Cotabato"],
    totalPerformances: 25
  },
  {
    id: "ena-mori",
    name: "Ena Mori",
    type: "Solo",
    metroManila: ["Marikina City", "Makati City", "Quezon City", "Pasay City"],
    luzon: [],
    visayas: ["Iloilo City, Iloilo"],
    mindanao: [],
    totalPerformances: 5
  },
  {
    id: "shirebound",
    name: "Shirebound",
    type: "Group",
    metroManila: ["Pasay City", "Mandaluyong City", "San Juan City", "Quezon City", "Manila City", "Makati City", "Taguig City"],
    luzon: ["Baguio City, Benguet"],
    visayas: [],
    mindanao: [],
    totalPerformances: 8
  },
  {
    id: "dwta",
    name: "dwta",
    type: "Solo",
    metroManila: ["Pasay City", "Quezon City", "Mandaluyong City", "Pasig City", "San Juan City", "Makati City", "Taguig City", "Manila City"],
    luzon: ["Naga City, Camarines Sur", "Legazpi City, Albay", "Batangas City, Batangas", "Taytay, Rizal", "Tabaco City, Albay", "Baguio City, Benguet", "Olongapo City, Zambales", "Mabalacat City, Pampanga"],
    visayas: [],
    mindanao: [],
    totalPerformances: 16
  },
  {
    id: "illest-morena",
    name: "Illest Morena",
    type: "Solo",
    metroManila: ["Pasig City", "Quezon City", "Makati City", "Mandaluyong City", "Pasay City"],
    luzon: ["Baguio City, Benguet", "Lubao, Pampanga"],
    visayas: [],
    mindanao: [],
    totalPerformances: 7
  },
  {
    id: "earl-agustin",
    name: "Earl Agustin",
    type: "Solo",
    metroManila: ["Quezon City", "Pasig City", "Parañaque City", "Pasay City"],
    luzon: ["Tarlac City, Tarlac"],
    visayas: ["Cebu City, Cebu"],
    mindanao: ["Davao City, Davao del Sur", "Ozamiz City, Misamis Occidental"],
    totalPerformances: 8
  },
  {
    id: "hey-june",
    name: "HEY JUNE!",
    type: "Group",
    metroManila: ["Muntinlupa City", "Taguig City", "Quezon City", "Pasay City", "Makati City", "San Juan City", "Pasig City", "Mandaluyong City", "Manila City", "Marikina City"],
    luzon: ["Lucban, Quezon", "San Fernando City, La Union", "Malolos City, Bulacan", "Montalban (Rodriguez), Rizal", "Antipolo City, Rizal", "Angeles City, Pampanga", "Baguio City, Benguet", "Dasmariñas City, Cavite"],
    visayas: [],
    mindanao: ["Prosperidad, Agusan del Sur", "Koronadal City, South Cotabato"],
    totalPerformances: 20
  },
  {
    id: "jikamarie",
    name: "Jikamarie",
    type: "Solo",
    metroManila: ["Mandaluyong City", "Pasay City", "Makati City", "Quezon City"],
    luzon: ["Lubao, Pampanga"],
    visayas: [],
    mindanao: [],
    totalPerformances: 5
  },
  {
    id: "maki",
    name: "Maki",
    type: "Solo",
    metroManila: ["Navotas City", "Pasay City", "Quezon City", "Pasig City"],
    luzon: ["Baguio City, Benguet", "Santa Cruz, Laguna"],
    visayas: ["Moalboal, Cebu", "Iloilo City, Iloilo", "Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 9
  },
  {
    id: "al-james",
    name: "Al James",
    type: "Solo",
    metroManila: ["Pasay City", "Quezon City", "Parañaque City", "Makati City", "Manila City"],
    luzon: ["Naga City, Camarines Sur", "Antipolo City, Rizal", "Mabalacat City, Pampanga", "Bocaue, Bulacan", "Dagupan City, Pangasinan", "Lubao, Pampanga", "Tagaytay City, Cavite", "Dasmariñas City, Cavite", "Taytay, Rizal", "Lipa City, Batangas"],
    visayas: ["Bacolod City, Negros Occidental", "Ormoc City, Leyte"],
    mindanao: [],
    totalPerformances: 17
  },
  {
    id: "kiyo",
    name: "Kiyo",
    type: "Solo",
    metroManila: ["Taguig City", "Quezon City", "Mandaluyong City", "Marikina City", "Pasig City", "Muntinlupa City", "Makati City"],
    luzon: ["Tayabas City, Quezon", "Lubao, Pampanga", "Marilao, Bulacan", "Baguio City, Benguet"],
    visayas: ["Bacolod City, Negros Occidental", "Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 13
  },
  {
    id: "callalily",
    name: "Callalily",
    type: "Group",
    metroManila: ["Mandaluyong City", "Manila City", "Quezon City"],
    luzon: ["Bacnotan, La Union", "Antipolo City, Rizal", "Real, Quezon", "Angeles City, Pampanga", "Balagtas, Bulacan", "Dinalupihan, Bataan", "San Fernando City, La Union", "Santa Cruz, Zambales"],
    visayas: [],
    mindanao: ["Cotabato City, South Cotabato"],
    totalPerformances: 12
  },
  {
    id: "hev-abi",
    name: "Hev Abi",
    type: "Solo",
    metroManila: ["Quezon City"],
    luzon: ["Lubao, Pampanga", "San Fernando City, La Union", "Paoay, Ilocos Norte"],
    visayas: [],
    mindanao: [],
    totalPerformances: 4
  },
  {
    id: "juan-karlos-labajo",
    name: "Juan Karlos Labajo",
    type: "Solo",
    metroManila: ["Taguig City", "Muntinlupa City", "Makati City", "Marikina City"],
    luzon: ["Angeles City, Pampanga"],
    visayas: ["Bacolod City, Negros Occidental", "Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 7
  },
  {
    id: "missing-filemon",
    name: "Missing Filemon",
    type: "Group",
    metroManila: [],
    luzon: [],
    visayas: ["Cebu City, Cebu", "Balamban, Cebu", "Ormoc City, Leyte", "Talisay City, Cebu", "San Carlos City, Negros Occidental", "Mandaue City, Cebu", "Lapu-Lapu City, Cebu", "Naga City, Cebu"],
    mindanao: ["Mambajao, Camiguin", "Davao City, Davao del Sur", "Claveria, Misamis Oriental"],
    totalPerformances: 11
  },
  {
    id: "kurt-fick",
    name: "Kurt Fick",
    type: "Solo",
    metroManila: [],
    luzon: [],
    visayas: ["Cebu City, Cebu", "Tagbilaran City, Bohol", "San Carlos City, Negros Occidental"],
    mindanao: ["Dipolog City, Zamboanga del Norte"],
    totalPerformances: 4
  },
  {
    id: "zild-benitez",
    name: "Zild Benitez",
    type: "Solo",
    metroManila: ["Quezon City", "Mandaluyong City", "Pasig City"],
    luzon: ["Pili, Camarines Sur", "Dasmariñas City, Cavite", "Angeles City, Pampanga", "Los Baños, Laguna"],
    visayas: ["Iloilo City, Iloilo"],
    mindanao: [],
    totalPerformances: 8
  },
  {
    id: "unique-salonga",
    name: "Unique Salonga",
    type: "Solo",
    metroManila: ["Quezon City", "Pasig City"],
    luzon: ["Batac City, Ilocos Norte"],
    visayas: [],
    mindanao: [],
    totalPerformances: 3
  },
  {
    id: "blaster",
    name: "Blaster",
    type: "Solo",
    metroManila: ["Marikina City", "Quezon City", "Mandaluyong City", "Pasig City"],
    luzon: [],
    visayas: [],
    mindanao: [],
    totalPerformances: 4
  },
  {
    id: "barbie-almalbis",
    name: "Barbie Almalbis",
    type: "Solo",
    metroManila: ["Las Piñas City", "Quezon City", "Mandaluyong City", "Pasig City", "Taguig City", "Marikina City", "San Juan City", "Muntinlupa City", "Makati City"],
    luzon: ["Tagaytay City, Cavite", "Pulilan, Bulacan", "Santo Tomas City, Batangas", "Baliwag City, Bulacan"],
    visayas: ["Iloilo City, Iloilo"],
    mindanao: ["Prosperidad, Agusan del Sur"],
    totalPerformances: 15
  },
  {
    id: "janine-tenoso",
    name: "Janine Teñoso",
    type: "Solo",
    metroManila: ["Makati City", "Quezon City", "Manila City", "Taguig City", "Pasay City", "Pasig City", "Mandaluyong City", "Las Piñas City"],
    luzon: ["San Pedro City, Laguna", "Cavite City, Cavite"],
    visayas: ["Tagbilaran City, Bohol"],
    mindanao: [],
    totalPerformances: 11
  },
  {
    id: "sugarcane",
    name: "Sugarcane",
    type: "Group",
    metroManila: ["Mandaluyong City", "Manila City", "Quezon City", "Pasig City", "Malabon City", "Muntinlupa City"],
    luzon: ["Calamba City, Laguna", "Santa Rosa City, Laguna", "San Pablo City, Laguna", "Pakil, Laguna", "Bocaue, Bulacan", "Lipa City, Batangas", "Tagaytay City, Cavite", "Los Baños, Laguna", "Antipolo City, Rizal", "Tanza, Cavite", "Baliwag City, Bulacan"],
    visayas: ["Ormoc City, Leyte"],
    mindanao: [],
    totalPerformances: 18
  },
  {
    id: "silent-sanctuary",
    name: "Silent Sanctuary",
    type: "Group",
    metroManila: ["Pasay City", "Makati City", "Quezon City", "Marikina City", "Muntinlupa City", "Pasig City", "San Juan City", "Mandaluyong City"],
    luzon: ["Santa Rosa City, Laguna", "Tagaytay City, Cavite", "Lubao, Pampanga", "Lipa City, Batangas", "Calumpit, Bulacan", "Naga City, Camarines Sur", "Biñan City, Laguna", "Mabalacat City, Pampanga", "Bamban, Tarlac", "San Pedro City, Laguna"],
    visayas: ["Bacolod City, Negros Occidental", "Mandaue City, Cebu", "Tagbilaran City, Bohol", "Roxas City, Capiz", "Iloilo City, Iloilo"],
    mindanao: ["Pagadian, Zamboanga del Sur", "Digos, Davao del Sur", "Davao City, Davao del Sur", "Cagayan de Oro City, Misamis Oriental"],
    totalPerformances: 27
  },
  {
    id: "moonstar88",
    name: "Moonstar88",
    type: "Group",
    metroManila: ["Pasig City", "Valenzuela City", "Quezon City", "Makati City", "Mandaluyong City", "Muntinlupa City", "Marikina City", "Manila City", "Taguig City"],
    luzon: ["Antipolo City, Rizal", "San Fernando City, La Union", "Silang, Cavite", "Baliwag City, Bulacan", "Santa Rosa City, Laguna"],
    visayas: ["Bacolod City, Negros Occidental", "Kalibo, Aklan"],
    mindanao: [],
    totalPerformances: 16
  },
  {
    id: "the-itchyworms",
    name: "The Itchyworms",
    type: "Group",
    metroManila: ["Manila City", "Quezon City", "Pasig City", "Marikina City", "Muntinlupa City", "Mandaluyong City", "Makati City", "Pasay City", "Caloocan City"],
    luzon: ["Ilagan City, Isabela", "Candon City, Ilocos Sur"],
    visayas: ["Ormoc City, Leyte", "Silay City, Negros Occidental"],
    mindanao: ["Davao City, Davao del Sur", "Cagayan de Oro City, Misamis Oriental", "Prosperidad, Agusan del Sur"],
    totalPerformances: 16
  },
  {
    id: "magnus-haven",
    name: "Magnus Haven",
    type: "Group",
    metroManila: ["Quezon City", "Valenzuela City", "Manila City"],
    luzon: ["Cabuyao City, Laguna", "Lucban, Quezon", "Biñan City, Laguna", "Angeles City, Pampanga", "Santa Rosa City, Laguna", "Santo Tomas City, Batangas", "Calamba City, Laguna"],
    visayas: ["Cebu City, Cebu"],
    mindanao: [],
    totalPerformances: 11
  },
  {
    id: "shamrock",
    name: "Shamrock",
    type: "Group",
    metroManila: ["Quezon City", "Parañaque City", "Marikina City", "Muntinlupa City", "Manila City", "Pasig City", "Pasay City"],
    luzon: ["Bangued, Abra", "San Miguel, Bulacan"],
    visayas: ["Concepcion, Iloilo"],
    mindanao: ["Panabo City, Davao del Norte", "Surigao City, Surigao del Norte", "Pagadian, Zamboanga del Sur"],
    totalPerformances: 13
  },
  {
    id: "tanya-markova",
    name: "Tanya Markova",
    type: "Group",
    metroManila: ["Muntinlupa City", "Marikina City", "Quezon City", "Makati City", "Mandaluyong City", "Pasig City", "Parañaque City", "Taguig City", "San Juan City", "Las Piñas City"],
    luzon: ["Dasmariñas City, Cavite", "Malolos City, Bulacan", "Botolan, Zambales", "Sorsogon City, Sorsogon", "Plaridel, Bulacan", "General Trias City, Cavite", "Silang, Cavite", "Angeles City, Pampanga", "Baliwag City, Bulacan", "Cainta, Rizal", "Balanga City, Bataan", "Cavite City, Cavite"],
    visayas: [],
    mindanao: [],
    totalPerformances: 22
  },
  {
    id: "6cyclemind",
    name: "6cyclemind",
    type: "Group",
    metroManila: ["Muntinlupa City", "Makati City", "Quezon City", "Pasig City", "Manila City", "Parañaque City", "Pasay City", "Mandaluyong City"],
    luzon: ["Mangatarem, Pangasinan", "Tayabas City, Quezon", "Balayan, Batangas", "Olongapo City, Zambales", "San Pedro City, Laguna", "Taytay, Rizal", "Ilagan City, Isabela", "Baliwag City, Bulacan"],
    visayas: ["Kalibo, Aklan", "Dumaguete City, Negros Oriental", "Tacloban City, Leyte", "Roxas City, Capiz"],
    mindanao: ["Claver, Surigao del Norte"],
    totalPerformances: 21
  }
];

// Helper to get total performance location count for all or single artist
export function getPerformancePinList(selectedArtistId: string | 'ALL'): Array<{
  id: string;
  artistId: string;
  artistName: string;
  artistType: 'Group' | 'Solo';
  cityName: string;
  regionGroup: 'Metro Manila' | 'Luzon' | 'Visayas' | 'Mindanao';
  coords: CityCoords;
}> {
  const pins: Array<{
    id: string;
    artistId: string;
    artistName: string;
    artistType: 'Group' | 'Solo';
    cityName: string;
    regionGroup: 'Metro Manila' | 'Luzon' | 'Visayas' | 'Mindanao';
    coords: CityCoords;
  }> = [];

  const artistsToInclude = selectedArtistId === 'ALL'
    ? OPM_PERFORMING_ARTISTS
    : OPM_PERFORMING_ARTISTS.filter(a => a.id === selectedArtistId);

  artistsToInclude.forEach(artist => {
    const processRegion = (cities: string[], regionGroup: 'Metro Manila' | 'Luzon' | 'Visayas' | 'Mindanao') => {
      cities.forEach(city => {
        const coords = CITY_COORDINATES[city];
        if (coords) {
          pins.push({
            id: `${artist.id}-${city.replace(/[^a-zA-Z0-9]/g, '-')}`,
            artistId: artist.id,
            artistName: artist.name,
            artistType: artist.type,
            cityName: city,
            regionGroup,
            coords
          });
        }
      });
    };

    processRegion(artist.metroManila, 'Metro Manila');
    processRegion(artist.luzon, 'Luzon');
    processRegion(artist.visayas, 'Visayas');
    processRegion(artist.mindanao, 'Mindanao');
  });

  return pins;
}
