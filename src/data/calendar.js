export const months = [
    'Meskerem · መስከረም', 'Tikimt · ጥቅምት', 'Hidar · ኅዳር', 'Tahsas · ታኅሣሥ',
    'Tir · ጥር', 'Yekatit · የካቲት', 'Megabit · መጋቢት', 'Miyazia · ሚያዝያ',
    'Ginbot · ግንቦት', 'Sene · ሰኔ', 'Hamle · ሐምሌ', 'Nehase · ነሐሴ', 'Pagume · ጳጉሜ'
];

const dayMs = 86400000;
const epoch = Date.UTC(2020, 8, 11) / dayMs; // Meskerem 1, 2013 E.C.
const start = year => epoch + (year - 2013) * 365 + Math.floor(year / 4) - Math.floor(2013 / 4);

export function todayEC(date = new Date()) {
    const local = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / dayMs;
    let year = date.getFullYear() - 7;
    if (local < start(year)) year--;
    const offset = local - start(year);
    return { year, month: Math.floor(offset / 30), day: offset % 30 + 1 };
}

// Julian computus. March 22 Julian is Megabit 26 in the Ethiopian calendar.
function fasika(year) {
    const y = year + 8;
    const d = (19 * (y % 19) + 15) % 30;
    const e = (2 * (y % 4) + 4 * (y % 7) - d + 34) % 7;
    return start(year) + 6 * 30 + 25 + d + e;
}

const annual = {
    101: 'Enkutatash · እንቁጣጣሽ',
    117: 'Meskel · መስቀል',
    306: 'Kuskuam · ቁስቋም',
    510: 'Ketera · ከተራ',
    511: 'Timket · ጥምቀት',
    512: 'Cana of Galilee · ቃና ዘገሊላ',
    616: 'Kidane Mihret · ኪዳነ ምሕረት',
    729: 'Annunciation · ብሥራት',
    1105: 'Peter & Paul · ጴጥሮስ ወጳውሎስ',
    1213: 'Debre Tabor · ደብረ ታቦር',
    1216: 'Assumption · ፍልሰታ'
};
const movable = {
    '-7': 'Hosanna · ሆሳዕና',
    '-3': 'Holy Thursday · ጸሎተ ሐሙስ',
    '-2': 'Good Friday · ስቅለት',
    0: 'Fasika · ትንሣኤ',
    39: 'Ascension · ዕርገት',
    49: 'Pentecost · ጰራቅሊጦስ'
};

export function calendarMonth(year, month) {
    const first = start(year) + month * 30;
    const length = Math.min(30, start(year + 1) - first);
    const easter = fasika(year);
    const genna = year % 4 === 0 ? 428 : 429;
    return Array.from({ length }, (_, index) => {
        const day = index + 1;
        const date = new Date((first + index) * dayMs);
        const key = (month + 1) * 100 + day;
        const delta = first + index - easter;
        const feasts = [key === genna ? 'Genna · ልደት' : annual[key], movable[delta]].filter(Boolean);
        const fasts = [];
        if (key >= 315 && key < genna) fasts.push('Prophets · ጾመ ነቢያት');
        if (key === genna - 1 || key === 510) fasts.push('Gahad · ጾመ ገሃድ');
        if (delta >= -69 && delta <= -67) fasts.push('Nineveh · ጾመ ነነዌ');
        if (delta >= -55 && delta < 0) fasts.push('Great Lent · ዐቢይ ጾም');
        if (delta >= 50 && key <= 1104) fasts.push('Apostles · ጾመ ሐዋርያት');
        if (key >= 1201 && key <= 1215) fasts.push('Filseta · ጾመ ፍልሰታ');
        if (!fasts.length && [3, 5].includes(date.getUTCDay()) && (delta < 0 || delta >= 50)
            && key !== genna && key !== 511) fasts.push('Weekly fast · ጾመ ድኅነት');
        return { day, date, feasts, fasts, daysFromFasika: delta };
    });
}
