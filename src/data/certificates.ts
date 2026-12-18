import type { ProjectImage } from './content';
export interface Certificate {
  id: string;
  name: string;
  issuer: string;
  date?: string;
  description: string;
  file: { src: string; type: 'image' | 'pdf'; preview?: ProjectImage };
  verifyUrl?: string;
  en?: Partial<Pick<Certificate, 'name' | 'issuer' | 'date' | 'description'>>;
}
// Sertifika dosyalarını public/certificates/ klasörüne koyun.
// Yeni kaydı aşağıdaki [ ] arasına ekleyin; her kayıt sonuna virgül koyun.
// name / issuer / description Türkçe; en alanı İngilizce karşılıklarıdır.
// Örnekler: DUZENLEME_REHBERI.md — örnek belge siteye otomatik eklenmez.
export const certificates: Certificate[] = [];
