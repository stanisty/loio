export interface PressPost {
  quote: string;
  publicationLink: string;
  weight: number;
  press: {
    name: string;
    logo: {
      width: number;
      height: number;
      mime: string;
      url: string;
    };
  };
}
