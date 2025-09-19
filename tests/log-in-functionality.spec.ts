import { test, expect, Locator, Page } from "@playwright/test";
import { LogInPage } from "../pages/log-in-page"; 


test('empty username, valid password', async ({ page }) => {

    let loginPage = new LogInPage(page)
    await page.goto('https://demo.applitools.com/')
    await loginPage.logIn('validUserName', 'validPassword')
    await loginPage.validatedHomePageURL('https://demo.applitools.com/app.html')


})
