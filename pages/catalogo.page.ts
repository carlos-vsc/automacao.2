import {Page, Locator} from "@playwright/test";

export class CatalogoPage {
    readonly page: Page
    readonly searchInput: Locator
    readonly favoriteButton: Locator
    

    constructor(page: Page) {
        this.page = page
        this.searchInput = page.getByTestId('search-input')
        this.favoriteButton = page.locator('.fav-btn')
    }

    async buscarFilme() {
        await this.searchInput.fill('avatar')
    }

    async favoritarFilme() {
        await this.favoriteButton.click()
    }
}
