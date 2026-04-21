import type { ReactNode } from 'react';

export type ColumnDefinition = { name: string | ReactNode; uid: string; sortable?: boolean; };
export type FilterOption = { name: string; uid: string; };
export type ItemData = { id: string | number; [key: string]: any; };

export const DefaultTableConfig = { rowsPerPage: 10, sortDirection: 'ascending' as const } as const;

export function capitalize(s: string): string {
  return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : '';
}

export function getObjectValue(obj: any, columnKey: string): any {
  return obj[columnKey] ?? '';
}

export function searchInObjectValues(obj: any, term: string, columns: ColumnDefinition[]): boolean {
  const lower = term.toLowerCase();
  return columns.some(col => String(getObjectValue(obj, col.uid)).toLowerCase().includes(lower));
}
