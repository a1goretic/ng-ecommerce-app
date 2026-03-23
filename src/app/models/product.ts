import { UserReview } from "./user-review";

export type Product = {
    id: string;
    name: string;
    price: number;
    imageUrl: string;
    description: string;
    rating: number;
    reviewCount: number;
    inStock: boolean;
    category: string;
    reviews: UserReview[];
};