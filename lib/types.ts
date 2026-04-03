export interface Startup {
  etkinlik: string;
  no: number;
  girişim_adı: string;
  açıklama: string;
  web_adı: string;
  web_url: string;
  founder: string;
  founder_linkedin: string;
  sektör: string;
}

export interface SectorStat {
  sektör: string;
  girişim_sayısı: number;
}

export interface UniqueStartup {
  no: number;
  girişim_adı: string;
  sektör: string;
}

export interface Stats {
  özet: string;
  toplam_uniq_girişim: number;
  sektörel_dağılım: SectorStat[];
  uniq_girişimler: UniqueStartup[];
}

export interface EventTab {
  key: string;
  label: string;
  count: number;
  startups: Startup[];
}
