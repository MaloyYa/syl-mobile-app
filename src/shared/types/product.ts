import { TSize } from './size';

export type TProduct = {
    brand_id: string;
    title: string;
    price: number;
    color: string;
    logo: string;
    category: string;
    article: string;
    avg_grade: number;
    id: string;
    sizes: Array<TSize>;
    available_sizes: Array<TSize>;
};
