import { expect, test } from "@src/fixtures/conf.fixture";
import { LoginPage } from "../../../../src/pages/dashboard/authentication/login.page";

test.describe('LOGIN', async () => {
    test('Login success suite', {
        annotation: {
            type: 'DB_AUTH',
            description: 'LOGIN'
        },
        tag: ['@LOGIN_001', '@UI', '@SMOKE']
    }, async ({ page, conf }) => {

        let loginPage = new LoginPage(page);

        await test.step("Step 1: Navigate Login page succeed and verify login elements visible ", async () => {            
            await loginPage.navigateLoginPage(process.env.BASE_URL!);
            const locatorUsername = await loginPage.getLocatorUsername();
            const locatorPassword = await loginPage.getLocatorPassword();
            const locatorLoginBtn = await loginPage.getLocatorLoginBtn();

            await expect(locatorUsername).toBeVisible();
            await expect(locatorPassword).toBeVisible();
            await expect(locatorLoginBtn).toBeEnabled();
        })
        await test.step("Step 2: Login success with valid credentials", async () => {
            const dashboardPage = await loginPage.login(conf.username, conf.password);

            //verify login succeed to dashboard page
            const menuItem = await dashboardPage.getMenuItem();
            await expect(menuItem).toBeVisible();  

            expect(await dashboardPage.getDashboardHeading()).toBeVisible();
            const isCollapsibleVisible = await dashboardPage.verifyCollapsibleBlockVisible();
            expect(isCollapsibleVisible).toBe(true);           
        })
    });
});