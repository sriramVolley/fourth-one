import { Locator, Page } from "@playwright/test";

export class cartone{
    readonly page:Page
    readonly firstname:Locator;
    readonly lastname:Locator;
    readonly zipcode:Locator;
    readonly continue:Locator;

    constructor(page:Page){
        this.page=page;
        this.firstname=page.locator('#first-name')
        this.lastname=page.locator('last-name')
        this.zipcode=page.locator('#postal-code')
        this.continue=page.locator('#continue')

    }

}