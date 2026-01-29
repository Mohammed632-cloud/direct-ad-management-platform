
// Color mapping utilities for view management
export const getViewColor = (index: number, isGlobal: boolean): string => {
  const globalColors = ['bg-gray-500', 'bg-blue-500', 'bg-green-500', 'bg-yellow-500'] as const;
  const myColors = ['bg-purple-500', 'bg-red-500', 'bg-pink-500', 'bg-indigo-500'] as const;
  const colors = isGlobal ? globalColors : myColors;
  return colors[index % colors.length];
};

export const getColumnCount = (visibleColumns: string | null | undefined): number => {
  if (!visibleColumns) return 0;
  return visibleColumns.split(',').filter(col => col.trim()).length;
};


