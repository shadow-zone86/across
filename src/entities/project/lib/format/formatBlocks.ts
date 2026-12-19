export function formatBlocksCount(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;

  let word = 'энергоблоков';

  if (mod10 === 1 && mod100 !== 11) {
    word = 'энергоблок';
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    word = 'энергоблока';
  }

  return `${count}\u00A0${word}`;
}
