export const abbreviateNumber = (value: number, skipOptions?: boolean): string =>
  Intl.NumberFormat('en-US', skipOptions ? undefined : { notation: 'compact', maximumFractionDigits: 1 }).format(value);
