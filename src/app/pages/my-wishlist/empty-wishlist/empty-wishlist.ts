import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MatButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-empty-wishlist',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [MatButton, MatIcon, RouterLink],
  template: `
    <section
      class="mx-auto mt-10 max-w-3xl rounded-3xl border border-gray-200 bg-white p-8 shadow-sm md:p-12"
      aria-labelledby="empty-wishlist-title"
    >
      <div class="flex flex-col items-center text-center">
        <div
          class="mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-pink-50 text-pink-500"
          aria-hidden="true"
        >
          <mat-icon class="h-10! w-10! text-4xl!">favorite_border</mat-icon>
        </div>

        <span class="mb-3 rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
          Your wishlist is empty
        </span>

        <h2 id="empty-wishlist-title" class="mb-3 text-3xl font-bold text-gray-900">
          Save products you love for later
        </h2>

        <p class="mb-8 max-w-xl text-base leading-7 text-gray-600">
          Browse the catalog and save your favorite items so you can compare them later and come back when you are ready to buy.
        </p>

        <div class="flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <a
            matButton="filled"
            routerLink="/products/all"
            class="inline-flex items-center justify-center gap-2"
          >
            <mat-icon>storefront</mat-icon>
            Explore products
          </a>

          <a
            matButton="outlined"
            routerLink="/products/electronics"
            class="inline-flex items-center justify-center gap-2"
          >
            <mat-icon>bolt</mat-icon>
            Shop electronics
          </a>
        </div>
      </div>

      <div class="mt-10 grid gap-4 md:grid-cols-3">
        <div class="rounded-2xl bg-gray-50 p-5 text-left">
          <h3 class="mb-2 text-base font-semibold text-gray-900">Keep track of favorites</h3>
          <p class="text-sm leading-6 text-gray-600">
            Add products to your wishlist and keep them in one place while you decide.
          </p>
        </div>

        <div class="rounded-2xl bg-gray-50 p-5 text-left">
          <h3 class="mb-2 text-base font-semibold text-gray-900">Compare before you buy</h3>
          <p class="text-sm leading-6 text-gray-600">
            Save multiple options and quickly review their price, style, and availability.
          </p>
        </div>

        <div class="rounded-2xl bg-gray-50 p-5 text-left">
          <h3 class="mb-2 text-base font-semibold text-gray-900">Come back anytime</h3>
          <p class="text-sm leading-6 text-gray-600">
            Your saved picks stay ready for you whenever you want to continue shopping.
          </p>
        </div>
      </div>
    </section>
  `,
  styles: ``,
})
export class EmptyWishlist {}
