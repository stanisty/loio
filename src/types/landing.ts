export type Colors = 'periwinkle' | 'melon' | 'lilac' | 'sunset' | 'blue' | 'emerald' | undefined;

export type LandingColor = Extract<Colors, 'blue' | 'periwinkle' | 'lilac' | 'emerald'>;
