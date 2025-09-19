// import
import { expect, Locator, Page } from "@playwright/test";

//class goes here
export class LogInPage{
// variables/properties
    page: Page
    usernameLocator: Locator
    passwordLocator: Locator
    logInButtonLocator: Locator
    homePageURL: string

 //constructor
    constructor (page: Page) {
    this.page = page
    this.usernameLocator = page.locator('input[id="username"]')
    this.passwordLocator = page.locator('input[id="password"]')
    this.logInButtonLocator = page.locator('a[id="log-in"]')
    this.homePageURL = "https://demo.applitools.com/app.html"
    }
//methods
    async logIn(username: string, password: string): Promise<void>{
       await this.usernameLocator.fill(username)
       await this.passwordLocator.fill(password)
       await this.logInButtonLocator.click()
    }

    validatedHomePageURL(homePageURL: string): void{
        expect(this.page).toHaveURL(this.homePageURL)
    }
}




