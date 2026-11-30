import { formatDate } from '@angular/common';
import { Pipe, PipeTransform } from '@angular/core';

/** LocalDateTime da API representa Brasília; strings com offset já representam um instante. */
export function formatarDataBrasilia(value: string | number | Date, format: string): string {
  let normalized = value;
  if (typeof value === 'string') {
    if (/^\d{4}-\d{2}-\d{2}$/.test(value)) {
      normalized = `${value}T00:00:00-03:00`;
    } else if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?$/.test(value)) {
      normalized = `${value}-03:00`;
    }
  }
  return formatDate(normalized, format, 'pt-BR', '-0300');
}

@Pipe({ name: 'brasiliaDate' })
export class BrasiliaDatePipe implements PipeTransform {
  transform(value: string | number | Date | null | undefined, format = 'short'): string | null {
    return value == null || value === '' ? null : formatarDataBrasilia(value, format);
  }
}
