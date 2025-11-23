import { Page } from "@playwright/test";
import { DashboardBasePage } from "../dashboard-base.page";
import { DashboardPage } from "../dashboard/dashboard.page";


export class LoginPage extends DashboardBasePage{
    
    constructor(page: Page){
        super(page);
    }

    async navigateLoginPage(baseUrl: string){
        await this.page.goto(`${baseUrl}/wp-admin`, { waitUntil: 'domcontentloaded' });        
    }

    async getLocatorUsername(){
        return this.page.locator('#user_login');  
    }

    async getLocatorPassword(){
        return this.page.locator('#user_pass');        
    }

    async getLocatorLoginBtn(){
        return this.page.locator('#wp-submit');
    }

    async login ( username: string, password: string){
        const locatorUsername = await this.getLocatorUsername();
        const locatorPassword = await this.getLocatorPassword();
        const locatorLoginBtn = await this.getLocatorLoginBtn();

        await locatorUsername.fill(username);
        await locatorPassword.fill(password);
        await locatorLoginBtn.click();

        return new DashboardPage(this.page);
    }       
}
 