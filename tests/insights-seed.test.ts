import { expect, test } from 'vitest';
import { insightsSeed } from './fixtures/insights-seed';

const shift = (date: string, days: number) => { const [y, m, d] = date.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + days)).toISOString().slice(0, 10); };

test('the seeded protein target is met on 60 of the latest 84 days whatever weekday the seed ends on', () => {
  for (let offset = 0; offset < 7; offset += 1) {
    const seed = insightsSeed(shift('2026-03-02', offset));
    const detail = new Map(seed.food.map((day) => [day.date, day.entries.reduce((sum, entry) => sum + Number(entry['Protein (g)']), 0)]));
    const totals = new Map(seed.daily.filter((row) => row.domain === 'nutrition_totals').map((row) => [row.date, Number(row.values['Protein (g)'])]));
    const latest = [...totals.keys()].sort().slice(-84);
    const met = latest.filter((date) => (detail.get(date) ?? totals.get(date)!) >= 160).length;
    expect(latest).toHaveLength(84);
    expect(met, `end offset ${offset}`).toBe(60);
  }
});
