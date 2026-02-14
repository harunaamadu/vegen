export interface Product {
  id: number;
  name: string;
  slug: string;
  price: number;
  oldPrice?: number;
  image: string;
  hoverImage?: string;
  icon?: string;
  weight?: number;
  weightUnit?: string;
  coordinate?: number[];
  dur?: number;
  delay?: number;
  category?: string;
  badge?: string;
  rating?: number;
  isNew?: boolean;
}
