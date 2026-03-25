import { Injectable } from "@angular/core";
import { Observable, of } from "rxjs";

@Injectable({
    providedIn: 'root',
})
export class CategoryApi {
    private categories = ['all', 'electronics', 'clothing', 'accessories', 'home'];

    getCategories(): Observable<string[]> {
        return of(this.categories);
    }
}