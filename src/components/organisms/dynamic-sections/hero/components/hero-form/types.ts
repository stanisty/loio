export type HeroFormFieldOption = {
  id: number;
  option: string;
};

export type HeroFormField = {
  id: number;
  type: 'dropdown' | 'text' | 'email' | 'promocode';
  placeholder: string;
  required: boolean | null;
  dropdownOptions: HeroFormFieldOption[];
  slug: string;
};

export type HeroFormValues = Record<string, string>;
