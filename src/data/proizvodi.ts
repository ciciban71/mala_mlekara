import type { ImageMetadata } from 'astro';
import mladiKajmak from '../assets/proizvodi/mladi_kajmak.webp';
import mladiSir from '../assets/proizvodi/mladi_sir.webp';
import zreliSir from '../assets/proizvodi/zreli_sir.webp';
import sitanSir from '../assets/proizvodi/sitan_sir_namaz.webp';

export interface Proizvod {
  id: string;
  naziv: string;
  opis: string;
  sastojci?: string;
  /** Без слике се производ приказује само текстом, никад празним оквиром. */
  slika?: ImageMetadata;
  alt?: string;
}

export const proizvodi: Proizvod[] = [
  {
    id: 'mladi-kajmak',
    naziv: 'Млади кајмак',
    opis: 'Скида се сваког јутра. Мек и благ. Најбољи је уз топао хлеб, пре него што стигнете да поставите сто.',
    sastojci: 'млеко, со',
    slika: mladiKajmak,
    alt: 'Листови младог кајмака у глиненој чинији на трави'
  },
  {
    id: 'zreli-kajmak',
    naziv: 'Зрели кајмак',
    opis: 'Исти кајмак, само је одстајао. Јачи и пунији, за лепињу и роштиљ.',
    sastojci: 'млеко, со'
  },
  {
    id: 'mladi-sir',
    naziv: 'Млади сир',
    opis: 'Бео, чврст и свеж. Правимо га слан или неслан, реците како волите.',
    sastojci: 'млеко, сирило, со',
    slika: mladiSir,
    alt: 'Кришке младог сира у глиненој чинији'
  },
  {
    id: 'zreli-sir',
    naziv: 'Зрели сир',
    opis: 'Пун укус, за полако. Иде уз вино и домаћу пршуту.',
    sastojci: 'млеко, сирило, со',
    slika: zreliSir,
    alt: 'Комади зрелог сира у глиненој чинији'
  },
  {
    id: 'sitan-sir',
    naziv: 'Ситан сир',
    opis: 'Маже се као намаз. За хлеб, сусам салату, питу и гибаницу.',
    slika: sitanSir,
    alt: 'Ситан сир за мазање у глиненој чинији'
  }
];
