/** Подаци који се појављују на више места. Мењају се само овде. */

/** Док је true, сајт је скривен од претраживача и поруџбеница не шаље ништа. */
export const PREGLED = import.meta.env.PUBLIC_LIVE !== 'true';

export const naziv = 'Мала млекара Јанић';

/** potvrdjeno: false значи да власник још треба да потврди податак. */
export const kontakt = {
  telefon: { prikaz: '+381 XX XXX XXXX', tel: null as string | null, potvrdjeno: false },
  radnoVreme: { prikaz: 'Понедељак–субота, 7–19 ч', potvrdjeno: false },
  adresa: { ulica: 'Жича бб', mesto: '36000 Краљево' },
  lat: 43.7013693,
  lng: 20.6513802
};

export const mapaUputstva = `https://www.google.com/maps/dir/?api=1&destination=${kontakt.lat},${kontakt.lng}&destination_place_id=ChIJc3UKoaEBV0cRI3CtILj_JpU`;
export const mapaUgradjena = `https://www.google.com/maps?q=${kontakt.lat},${kontakt.lng}&z=14&hl=sr&output=embed`;

export const krave = ['Шарка', 'Рогуља', 'Перка', 'Цвета', 'Милка', 'Белка'];

export const mediji = [
  {
    izvor: 'Еспресо / РТС',
    datum: 'март 2026.',
    naslov: 'Кајмак из Жиче код Краљева стиже у све крајеве земље',
    url: 'https://www.espreso.co.rs/vesti/drustvo/1589711/porodica-janic-kod-kraljeva-pravi-sir-i-kajmak'
  },
  {
    izvor: 'Портал Круг',
    datum: 'јул 2026.',
    naslov: 'Од породичног газдинства до успешне млекаре',
    url: 'https://www.krug.rs/od-porodicnog-gazdinstva-do-uspesne-mlekare-ljupka-janic-iz-zice-proizvodi-sir-i-kajmak-za-kupce-sirom-srbije/'
  },
  {
    izvor: 'Агромедија',
    datum: 'децембар 2020.',
    naslov: 'Жичанка Љупка Јанић о свим тајнама краљевачког кајмака',
    url: 'https://www.agromedia.rs/agro-teme/prehrambena-industrija/zicanka-ljupka-janic-o-svim-tajnama-kraljevackog-kajmaka/'
  }
];
