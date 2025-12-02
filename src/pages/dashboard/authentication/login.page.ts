import { Page } from "@playwright/test";
import { DashboardBasePage } from "../dashboard-base.page";
import { DashboardPage } from "../dashboard/dashboard.page";


export class LoginPage extends DashboardBasePage {

    constructor(page: Page) {
        super(page);
    }

    get loginLocs() {
        return {
            logo: "",
            form: {
                username: "#user_login",
                password: "#user_pass",
                rememberMe: "",
                btnLogin: "#wp-submit",
            },
            link: {
                lostPassword: "",
                goback: ""
            }
        }
    }

    async navigateLoginPage(baseUrl: string) {
        await this.page.goto(`${baseUrl}/wp-admin`, { waitUntil: 'domcontentloaded' });
    }

    async login(username: string, password: string) {

        const formLocs = this.loginLocs.form;

        await this.getSelection(formLocs.username).fill(username);
        await this.getSelection(formLocs.password).fill(password);
        await this.getSelection(formLocs.btnLogin).click();

        return new DashboardPage(this.page);
    }
}
