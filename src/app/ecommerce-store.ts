import { Product } from './models/product';
import {
    signalStore,
    withState,
    withComputed,
    patchState,
    withMethods,
    signalMethod,
} from '@ngrx/signals';
import { computed, inject } from '@angular/core';
import { produce } from 'immer';
import { Toaster } from './services/toaster';
import { CartItem } from './models/cart';
import { MatDialog } from '@angular/material/dialog';
import { SignInDialog } from './components/sign-in-dialog/sign-in-dialog';
import { SignInParams, SignUpParams, User } from './models/user';
import { Router } from '@angular/router';
import { Order } from './models/order';
import { withLocalStorage, withStorageSync } from '@angular-architects/ngrx-toolkit';
import { AddReviewParams, UserReview } from './models/user-review';
import { SeoManager } from './services/seo-manager';
import { sign } from 'crypto';

export type EcommerceState = {
    products: Product[];
    category: string;
    wishlistItems: Product[];
    cartItems: CartItem[];
    user: User | undefined;

    loading: boolean;
    selectedProductId: string | undefined;
    writeReview: boolean;
}

export const EcommerceStore = signalStore(
    {
        providedIn: 'root'
    },

   withState({
    products: [
        {
        id: '1',
        name: 'Wireless Noise-Cancelling Headphones',
        price: 99.99,
        imageUrl: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        description: 'High-quality wireless headphones with noise cancellation.',
        rating: 4.5,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
            {
                id: '1-1',
                productId: '1',
                userName: 'Amir K.',
                userImageUrl: 'https://randomuser.me/api/portraits/men/12.jpg',
                rating: 5,
                title: 'Top Sound',
                comment: 'Sehr guter Klang und die Noise-Cancelling-Funktion funktioniert im Alltag echt stark.',
                reviewDate: new Date('2026-03-10'),
            },
            {
                id: '1-2',
                productId: '1',
                userName: 'Laura M.',
                userImageUrl: 'https://randomuser.me/api/portraits/women/18.jpg',
                rating: 4,
                title: 'Lange Akkulaufzeit',
                comment: 'Trägt sich angenehm und der Akku hält mehrere Tage ohne Probleme.',
                reviewDate: new Date('2026-03-14'),
            }
        ]
        },
        {
        id: '2',
        name: 'Smart 4K TV',
        price: 499.99,
        imageUrl: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80',
        description: 'Ultra HD Smart TV with built-in streaming.',
        rating: 4.2,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
            {
                id: '2-1',
                productId: '2',
                userName: 'Denis R.',
                userImageUrl: 'https://randomuser.me/api/portraits/men/33.jpg',
                rating: 4,
                title: 'Starkes Bild',
                comment: 'Bildqualität ist super und Apps starten schnell. Für Filme absolut ausreichend.',
                reviewDate: new Date('2026-03-08'),
            },
            {
                id: '2-2',
                productId: '2',
                userName: 'Sophie T.',
                userImageUrl: 'https://randomuser.me/api/portraits/women/28.jpg',
                rating: 4.4,
                title: 'Tolles Streaming-Erlebnis',
                comment: 'Apps laufen flüssig und die Farben sehen richtig gut aus, vor allem bei Serien und Filmen.',
                reviewDate: new Date('2026-03-12'),
            }
        ]
        },
        {
        id: '3',
        name: 'Professional Camera',
        price: 899.99,
        imageUrl: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
        description: 'DSLR camera for professional photography.',
        rating: 4.7,
        reviewCount: 2,
        inStock: true,
        category: 'electronics',
        reviews: [
            {
                id: '3-1',
                productId: '3',
                userName: 'Murat A.',
                userImageUrl: 'https://randomuser.me/api/portraits/men/41.jpg',
                rating: 5,
                title: 'Mega Bildqualität',
                comment: 'Die Fotos sind super scharf und auch bei wenig Licht kommt noch viel Detail heraus.',
                reviewDate: new Date('2026-03-09'),
            },
            {
                id: '3-2',
                productId: '3',
                userName: 'Clara B.',
                userImageUrl: 'https://randomuser.me/api/portraits/women/35.jpg',
                rating: 4.4,
                title: 'Stark für Hobbyfotografie',
                comment: 'Liegt gut in der Hand und liefert wirklich schöne Ergebnisse ohne viel Nachbearbeitung.',
                reviewDate: new Date('2026-03-15'),
            }
        ]
        },
        {
        id: '4',
        name: 'Smart Watch',
        price: 149.99,
        imageUrl: 'https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?auto=format&fit=crop&w=800&q=80',
        description: 'Feature-rich smart watch with health tracking.',
        rating: 4.2,
        reviewCount: 2,
        inStock: true,
        category: 'wearables',
        reviews: [
            {
                id: '4-1',
                productId: '4',
                userName: 'Nina S.',
                userImageUrl: 'https://randomuser.me/api/portraits/women/42.jpg',
                rating: 4,
                title: 'Praktisch im Alltag',
                comment: 'Benachrichtigungen kommen zuverlässig an und das Display ist angenehm hell.',
                reviewDate: new Date('2026-03-07'),
            },
            {
                id: '4-2',
                productId: '4',
                userName: 'Elias K.',
                userImageUrl: 'https://randomuser.me/api/portraits/men/51.jpg',
                rating: 4.4,
                title: 'Gute Fitnessfunktionen',
                comment: 'Tracking für Schritte und Training passt gut und die Uhr trägt sich angenehm.',
                reviewDate: new Date('2026-03-13'),
            }
        ]
        },
        {
        id: '5',
        name: 'Bluetooth Speaker',
        price: 59.99,
        imageUrl: 'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80',
        description: 'Portable Bluetooth speaker with deep bass.',
        rating: 4.7,
        reviewCount: 2,
        inStock: false,
        category: 'audio',
        reviews: [
            {
                id: '5-1',
                productId: '5',
                userName: 'Paul D.',
                userImageUrl: 'https://randomuser.me/api/portraits/men/24.jpg',
                rating: 5,
                title: 'Klein aber laut',
                comment: 'Für die Größe echt starker Sound und der Bass ist überraschend kräftig.',
                reviewDate: new Date('2026-03-06'),
            },
            {
                id: '5-2',
                productId: '5',
                userName: 'Mira L.',
                userImageUrl: 'https://randomuser.me/api/portraits/women/22.jpg',
                rating: 4.4,
                title: 'Ideal für unterwegs',
                comment: 'Schnell verbunden, guter Akku und perfekt für Balkon oder Park.',
                reviewDate: new Date('2026-03-11'),
            }
        ]
        },
        {
        id: '6',
        name: 'Fitness Tracker',
        price: 39.99,
        imageUrl: 'https://images.unsplash.com/photo-1511733897355-6b2a7c1e1c49?auto=format&fit=crop&w=800&q=80',
        description: 'Track your daily activity and sleep patterns.',
        rating: 4.0,
        reviewCount: 2,
        inStock: true,
        category: 'fitness',
        reviews: [
            {
                id: '6-1',
                productId: '6',
                userName: 'Jonas P.',
                userImageUrl: 'https://randomuser.me/api/portraits/men/45.jpg',
                rating: 4,
                title: 'Macht was es soll',
                comment: 'Schritte und Schlaf werden sauber erfasst, genau das was ich gesucht habe.',
                reviewDate: new Date('2026-03-05'),
            },
            {
                id: '6-2',
                productId: '6',
                userName: 'Selina H.',
                userImageUrl: 'https://randomuser.me/api/portraits/women/46.jpg',
                rating: 4,
                title: 'Preis-Leistung passt',
                comment: 'Für den Preis wirklich solide und motiviert mich, mich mehr zu bewegen.',
                reviewDate: new Date('2026-03-16'),
            }
        ]
        },
        {
        id: '7',
        name: 'Laptop Backpack',
        price: 29.99,
        imageUrl: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
        description: 'Durable backpack for laptops and accessories.',
        rating: 4.3,
        reviewCount: 2,
        inStock: true,
        category: 'accessories',
        reviews: [
            {
                id: '7-1',
                productId: '7',
                userName: 'Tobias W.',
                userImageUrl: 'https://randomuser.me/api/portraits/men/54.jpg',
                rating: 4.2,
                title: 'Sehr praktisch',
                comment: 'Laptop, Ladegerät und Zubehör passen gut rein und der Rucksack wirkt stabil.',
                reviewDate: new Date('2026-03-04'),
            },
            {
                id: '7-2',
                productId: '7',
                userName: 'Anna F.',
                userImageUrl: 'https://randomuser.me/api/portraits/women/30.jpg',
                rating: 4.4,
                title: 'Bequem und leicht',
                comment: 'Auch mit Laptop angenehm zu tragen und optisch schlicht genug fürs Büro.',
                reviewDate: new Date('2026-03-17'),
            }
        ]
        }
    ],
    category: 'all',
    wishlistItems: [],
    cartItems: [],
    user: undefined,
    loading: false,
    selectedProductId: undefined,
    writeReview: false,
   } as EcommerceState),
   withStorageSync(
    {
        key: 'modern-store',
        autoSync: typeof localStorage !== 'undefined',
        select: (state: EcommerceState) => ({
            wishlistItems: state.wishlistItems,
            cartItems: state.cartItems,
            user: state.user,
        }),
    },
    withLocalStorage<EcommerceState>(),
   ),
   withComputed(({ category, products, wishlistItems, cartItems, selectedProductId }) => ({
    filteredProducts: computed(() => {
        if (category() === 'all') return products();

        return products().filter((p) => p.category === category().toLowerCase());
    }),
    wishlistCount: computed(() => wishlistItems().length),
    cartCount: computed(() => cartItems().reduce((acc, item) => acc + item.quantity, 0)),
    selectedProduct: computed(() => products().find(p => p.id === selectedProductId())),
   })),
   withMethods((store, toaster = inject(Toaster), matDialog = inject(MatDialog), seoManager = inject(SeoManager), router = inject(Router)) => ({
    setProductsListSeoTags: signalMethod<string | undefined>((category) => {
        const categoryName = category ? category.charAt(0).toUpperCase() + category.slice(1) : 'All Products';
        const description = category ? `Browse our collection of ${category} products` : 'Browse our collection of products';
        seoManager.updateSeoTags({
            title: categoryName,
            description,
        });
    }),
    setCategory: signalMethod<string>((category: string) => {
        patchState(store, { category});
    }),
    setProductId: signalMethod<string>((productId: string) => {
        patchState(store, { selectedProductId: productId });
    }),
    setProductSeoTags: signalMethod<Product | undefined>((product) => {
        if (!product) return;
        seoManager.updateSeoTags({
            title: product.name,
            description: product.description,
            image: product.imageUrl,
            type: 'product',
        });
    }),
    addToWishList:(product: Product) => {
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
            if (!draft.find(p => p.id === product.id)) {
                draft.push(product);
            };
        });
        
        patchState(store, { wishlistItems: updatedWishlistItems });
        toaster.success('Added to wishlist!');
    },

    removeFromWishlist: (product: Product) => {
        patchState(store, {
            wishlistItems: store.wishlistItems().filter(p => p.id !== product.id),
        });
        toaster.success('Removed from wishlist!');
    },

    clearWishlist: () => {
        patchState(store, { wishlistItems: [] });
        toaster.success('Wishlist cleared!');
    },

    addToCart: (product: Product, quantity = 1) => {
        const existingItemIndex = store.cartItems().findIndex(i => i.product.id === product.id);

        const updatedCartItems = produce(store.cartItems(), (draft) => {
            if (existingItemIndex !== -1) {
                draft[existingItemIndex].quantity += quantity;
                return;
            }

            draft.push({ product, quantity });
        });

        patchState(store, { cartItems: updatedCartItems });
        toaster.success(existingItemIndex !== -1 ? 'Product added again!' : 'Product added to cart!');
    },

    setItemQuantity: (params: {productId: string, quantity: number}) => {
        const index = store.cartItems().findIndex(c => c.product.id === params.productId);
        const updated = produce(store.cartItems(), (draft) => {
            draft[index].quantity = params.quantity;
        });

        patchState(store, { cartItems: updated });
        toaster.success('Cart updated!');
    },

    addAllWishlistToCart: () => {
        const updatedCartItems = produce(store.cartItems(), (draft) => {
            store.wishlistItems().forEach(p => {
                if (!draft.find(c => c.product.id === p.id)) {
                    draft.push({ product: p, quantity: 1 });
                }
            });
        });
        patchState(store, { cartItems: updatedCartItems, wishlistItems: [] });
        toaster.success('All wishlist items added to cart!');
    },

    moveToWishlist: (product: Product) => {
        const updatedCartItems = store.cartItems().filter(p => p.product.id !== product.id);
        const updatedWishlistItems = produce(store.wishlistItems(), (draft) => {
            if (!draft.find(p => p.id === product.id)) {
                draft.push(product);
            }
        });
        patchState(store, { cartItems: updatedCartItems, wishlistItems: updatedWishlistItems });
        toaster.success('Product moved to wishlist!');
    },

    removeFromCart: (product: Product) => {
        patchState(store, {
            cartItems: store.cartItems().filter(c => c.product.id !== product.id),
        });
        toaster.success('Removed from cart!');
    },

    proceedToCheckout: () => {
        if (!store.user()) {
            matDialog.open(SignInDialog, {
                disableClose: true,
                data: {
                    checkout: true
                }
            });
            return;
        }

        router.navigate(['/checkout']);
    },

    placeOrder: async () => {
        patchState(store, { loading: true });

        const user = store.user();

        if(!user) {
            toaster.error('You must be signed in to place an order.');
            patchState(store, { loading: false });
            return;
        }

        const order: Order = {
            id: crypto.randomUUID(),
            userId: user.id,
            total: Math.round(store
                .cartItems()
                .reduce((acc, item) => acc + item.quantity * item.product.price, 0)),
            items: store.cartItems(),
            paymentStatus: 'success',
        };

        await new Promise(resolve => setTimeout(resolve, 1000));

        patchState(store, { cartItems: [], loading: false });
        router.navigate(['order-success']);
    },

    signIn: ({email, password, checkout, dialogId}: SignInParams) => {
        patchState(store, { 
            user: {
                id: '1',
                email,
                name: 'John Doe',
                imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
            },
        });

        if (dialogId) {
            matDialog.getDialogById(dialogId)?.close();
        }

        if (checkout) {
            router.navigate(['/checkout']);
        }
    },

    signUp: ({name, email, password, checkout, dialogId}: SignUpParams) => {
        patchState(store, { 
            user: {
                id: '1',
                email,
                name: 'John Doe',
                imageUrl: 'https://randomuser.me/api/portraits/men/1.jpg',
            },
        });

        if (dialogId) {
            matDialog.getDialogById(dialogId)?.close();
        }

        if (checkout) {
            router.navigate(['/checkout']);
        }
    },

    signOut: () => {
        patchState(store, { user: undefined });
    },

    showWriteReview: () => {
        patchState(store, { writeReview: true });
    },

    hideWriteReview: () => {
        patchState(store, { writeReview: false });
    },

    addReview: async ({title, comment, rating}: AddReviewParams) => {
        patchState(store, { loading: true });
        const product = store.products().find((p) => p.id === store.selectedProductId());
        if (!product) {
            patchState(store, { loading: false });
            toaster.error('Product not found!');
            return;
        }

        const review: UserReview = {
            id: crypto.randomUUID(),
            title,
            comment,
            rating,
            productId: product.id,
            userName: store.user()?.name || '',
            userImageUrl: store.user()?.imageUrl || '',
            reviewDate: new Date(),
        };

        const updatedProducts = produce(store.products(), (draft) => {
            const index = draft.findIndex((p) => p.id === product.id);
            draft[index].reviews.push(review);
            draft[index].rating =
                Math.round((draft[index].reviews.reduce((acc, r) => acc + r.rating, 0) /
                draft[index].reviews.length) *
                10
            ) / 10;
            draft[index].reviewCount = draft[index].reviews.length;
        });
        
        await new Promise((resolve) => setTimeout(resolve, 1000));
        patchState(store, { loading: false, products: updatedProducts, writeReview: false });
    },

   }))
);