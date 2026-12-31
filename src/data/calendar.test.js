import { test, expect } from 'vitest';
import { calendarMonth, todayEC } from './calendar';

function on(iso) {
    const { year, month, day } = todayEC(new Date(iso + 'T12:00:00'));
    const entry = calendarMonth(year, month)[day - 1];
    expect(entry.date.toISOString().slice(0, 10)).toBe(iso);
    return entry;
}

test('Ethiopian leap day and new year', () => {
    expect(calendarMonth(2019, 12)).toHaveLength(6);
    expect(calendarMonth(2020, 12)).toHaveLength(5);
    expect(on('2027-09-11').day).toBe(6);
    expect(on('2027-09-12').day).toBe(1);
    expect(on('2028-01-07').feasts[0]).toContain('Genna');
    expect(on('2028-01-07').fasts).toEqual([]);
});

test('movable feasts, fasts and weekly exceptions', () => {
    for (const date of ['2025-04-20','2026-04-12','2027-05-02','2028-04-16']) {
        expect(on(date).feasts[0]).toContain('Fasika');
    }
    expect(on('2027-02-22').fasts[0]).toContain('Nineveh');
    expect(on('2027-03-08').fasts[0]).toContain('Great Lent');
    expect(on('2027-05-05').fasts).toEqual([]);
    expect(on('2027-06-21').fasts[0]).toContain('Apostles');
    expect(on('2027-07-12').fasts).toEqual([]);
    expect(on('2027-08-19').fasts[0]).toContain('Filseta');
    expect(on('2027-08-19').feasts[0]).toContain('Debre Tabor');
    expect(on('2026-11-24').fasts[0]).toContain('Prophets');
});

import { fixed, season } from './gitsawe.json';

test('each day in a leap year has a Gitsawe record, including Pagume 6', () => {
    expect(Object.keys(fixed)).toHaveLength(366);
    for (let m = 1; m <= 13; m++) {
        for (const { day } of calendarMonth(2019, m - 1)) {
            const key = [day, m].map(n => String(n).padStart(2, '0')).join('-');
            expect(Object.keys(fixed[key])).toEqual(['Pauline epistle', 'General epistle', 'Acts', 'Misbak', 'Gospel', 'Kidassie']);
        }
    }
    expect(fixed['14-04'].Gospel).toBe('Matthew 10:15–23');
    for (const date of ['2026-04-12', '2027-05-02']) {
        expect(season[on(date).daysFromFasika].Gospel).toBe('John 20:1–19');
    }
});

import misbak from './misbak.json';

test('every fixed and seasonal Misbak has matching Ge’ez text for each reference', () => {
    for (const [cycle, readings] of Object.entries({ fixed, season })) {
        for (const [key, entry] of Object.entries(readings)) {
            const texts = misbak[cycle][key];
            expect(texts).toHaveLength(entry.Misbak.split(' / ').length);
            for (const text of texts) expect(text).toMatch(/[ሀ-ፚ]/);
        }
    }
});
