import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatDayRange, formatPersonName, formatPrice, printItinerary } from './index';
import { translations } from '../i18n/translations';
afterEach(() => { vi.useRealTimers(); vi.restoreAllMocks(); });
describe('localized itinerary formatting', () => {
  it('groups yen without decimals and retains cents for other currencies', () => {
    expect(formatPrice(12345, 'JPY', 'ja')).toBe('JPY\u00a012,345');
    expect(formatPrice(12345.67, 'EUR', 'ja')).toBe('EUR\u00a012,345.67');
    expect(formatPrice(12345.67, 'EUR', 'de')).toBe(new Intl.NumberFormat('de', {style:'currency',currency:'EUR',currencyDisplay:'code'}).format(12345.67));
  });
  it('places Japanese day counters and surnames after and before the correct values', () => {
    expect(formatDayRange(0, 0, 'ja')).toBe('1??');
    expect(formatDayRange(0, 2, 'ja')).toBe('1?3??');
    expect(formatDayRange(0, 0, 'en')).toBe('Day 1');
    expect(formatPersonName('??', '??', 'ja')).toBe('?? ??');
    expect(formatPersonName('Yui', 'Yamada', 'en')).toBe('Yui Yamada');
  });
  it('prints Japanese day labels and uses the trip currency for unlabelled prices', () => {
    vi.useFakeTimers();
    const printDocument = document.implementation.createHTMLDocument();
    const print = vi.fn();
    vi.spyOn(window, 'open').mockReturnValue({ document: printDocument, focus: vi.fn(), print } as unknown as Window);
    const t=translations.ja;
    printItinerary([{title:'??',activities:[{name:'??',time:'09:00',description:'',price:12000}]}],[],{title:t.printItinerary,day:t.day,activities:t.activities,optionalActivities:t.optionalActivities,accommodation:t.whereWeSleep,noAccommodation:t.noAccommodation,importantInfo:t.importantInfo,noTime:t.noTime,tripName:'??',language:'ja',currency:'JPY'});
    expect(printDocument.documentElement.outerHTML).toContain('1??: ??');
    expect(printDocument.querySelector('.price')?.textContent).toContain('JPY\u00a012,000');
    expect(printDocument.documentElement.outerHTML).toContain('<html lang="ja">');
    vi.runAllTimers();
    expect(print).toHaveBeenCalledOnce();
  });
});
