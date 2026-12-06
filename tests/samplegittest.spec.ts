
import { test } from '@playwright/test';

test("We are to learn git actions",async ({page}) => { // we are to use test.skip since the test is not ready for a prticular environment
    
    await page.goto("https://leaftaps.com/opentaps/control/main");

    await page.locator('//input[@id="username"]').fill("democsr2");

    await page.locator('//input[@id="password"]').fill("crmsfa");

    await page.locator('//input[@class="decorativeSubmit"]').click();

    await page.locator('//a[contains(text(),"CRM")]').click();

    await page.waitForTimeout(5000)

})