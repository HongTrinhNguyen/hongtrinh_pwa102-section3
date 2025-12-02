import { expect, test } from "@src/fixtures/conf.fixture";
import { LoginPage } from "../../../../src/pages/dashboard/authentication/login.page";

test.describe('LOGIN', async () => {
    test(('Login success suite QASE'), {
        annotation: {
            type: 'DB_AUTH',
            description: 'LOGIN'
        },
        tag: ['@LOGIN_001', '@UI', '@SMOKE']
    }, async ({ page, conf }) => {

        let loginPage = new LoginPage(page);

        await test.step("Step 1: Navigate Login page succeed and verify login elements visible ", async () => {
            await loginPage.navigateLoginPage(process.env.BASE_URL!);

            const formLocs = loginPage.loginLocs.form;


            await expect(loginPage.getSelection(formLocs.username)).toBeVisible();
            await expect(loginPage.getSelection(formLocs.password)).toBeVisible();
        });

        await test.step("Step 2: Login success with valid credentials", async () => {

            const dashboardPage = await loginPage.login(conf.username, conf.password);

            const toolbar = dashboardPage.dashboardBaseLocs.toolbar;
            const infoMyAccountLocator = toolbar.barMyAccount;
            const headingDashboard = dashboardPage.dashboardLocs.byName("Dashboard");
            const blocks = dashboardPage.getCollapsibleBlockLocators();

            //verify login succeed to dashboard page
            await expect(infoMyAccountLocator).toBeVisible();
            await expect(headingDashboard).toBeVisible();
            for (const block of blocks){
                await expect(block).toBeVisible();
            }
        });
    });

});