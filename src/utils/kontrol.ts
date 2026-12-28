// Yazılan bilgilerin doğru olup olmadığına bakan yardımcılar.

// Yazı baştan sona rakam mı? (^ yazının başı, $ sonu, + en az bir tane)
export function sadeceRakamMi(yazi: string) {
  return /^[0-9]+$/.test(yazi);
}

// Yazı baştan sona büyük harf mi?
function sadeceHarfMi(yazi: string) {
  return /^[A-Z]+$/.test(yazi);
}

// E-posta "ad@site.com" biçiminde mi?
export function epostaDogruMu(eposta: string) {
  const parcalar = eposta.split('@');
  if (parcalar.length !== 2 || eposta.includes(' ')) return false;

  const [ad, site] = parcalar;
  return ad !== '' && site.includes('.') && !site.startsWith('.') && !site.endsWith('.');
}

// Plakayı büyük harfe çevirir: "06 abc 123" → "06 ABC 123"
// Plakalarda İ harfi olmadığı için İ yazılırsa I yapılır.
export function plakayiDuzenle(yazi: string) {
  return yazi.trim().toUpperCase().replaceAll('İ', 'I');
}

// Plaka üç parçadan oluşur: il kodu, harfler ve rakamlar. Örnek: 06 ABC 123
export function plakaDogruMu(plaka: string) {
  const parcalar = plaka.split(' ');
  if (parcalar.length !== 3) return false;

  const [ilKodu, harfler, rakamlar] = parcalar;
  if (!sadeceRakamMi(ilKodu) || !sadeceHarfMi(harfler) || !sadeceRakamMi(rakamlar)) return false;

  const ilDogru = ilKodu.length === 2 && Number(ilKodu) >= 1 && Number(ilKodu) <= 81;
  const uzunlukDogru = harfler.length <= 3 && rakamlar.length >= 2 && rakamlar.length <= 5;
  return ilDogru && uzunlukDogru;
}

// Aranan yazı metnin içinde geçiyor mu? Büyük-küçük harfe ve boşluğa bakmaz.
export function geciyorMu(metin: string, aranan: string) {
  return sadelestir(metin).includes(sadelestir(aranan));
}

function sadelestir(yazi: string) {
  return yazi
    .replaceAll('İ', 'i')
    .replaceAll('I', 'i')
    .replaceAll('ı', 'i')
    .replaceAll(' ', '')
    .toLowerCase();
}
