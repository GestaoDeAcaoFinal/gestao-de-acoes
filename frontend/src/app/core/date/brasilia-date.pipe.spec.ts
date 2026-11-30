import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { BrasiliaDatePipe, formatarDataBrasilia } from './brasilia-date.pipe';

registerLocaleData(localePt, 'pt-BR');
describe('Datas no horário de Brasília', () => {
  const pipe = new BrasiliaDatePipe();
  it('preserva o horário local sem offset retornado pela API', () => {
    expect(pipe.transform('2026-11-30T09:15:00', 'dd/MM/yyyy HH:mm')).toBe('30/11/2026 09:15');
  });
  it('converte instantes UTC e com outros offsets sem conversão duplicada', () => {
    for (const value of ['2026-11-30T12:15:00Z', '2026-11-30T09:15:00-03:00', '2026-11-30T14:15:00+02:00']) {
      expect(pipe.transform(value, 'HH:mm')).toBe('09:15');
    }
  });
  it('converte a virada de dia para a data de Brasília usada nos filtros', () => {
    expect(formatarDataBrasilia('2026-11-30T01:15:00Z', 'yyyy-MM-dd')).toBe('2026-11-29');
  });
  it('não desloca datas sem horário para a véspera', () => {
    expect(pipe.transform('2026-11-30', 'dd/MM/yyyy HH:mm')).toBe('30/11/2026 00:00');
  });
  it('aceita Date, epoch e precisão fracionária da API', () => {
    const date = new Date('2026-11-30T12:15:00Z');
    expect(pipe.transform(date, 'HH:mm')).toBe('09:15');
    expect(pipe.transform(date.getTime(), 'HH:mm')).toBe('09:15');
    expect(pipe.transform('2026-11-30T09:15:00.123456789', 'HH:mm:ss.SSS')).toBe('09:15:00.123');
  });
  it('mantém vazios e usa o formato curto por padrão', () => {
    for (const value of [null, undefined, '']) expect(pipe.transform(value)).toBeNull();
    expect(pipe.transform('2026-11-30T09:15:00')).toContain('09:15');
  });
});
