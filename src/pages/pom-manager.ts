import { Page } from "@playwright/test"
import { LoginPage } from "./dashboard/authentication/login.page";
import { DashboardPage } from "./dashboard/dashboard/dashboard.page";

export class POMmanager {
    page: Page;
    loginPage: LoginPage;

    constructor(page: Page) {
        this.page = page;
    }

    getPage(pageName: "login" | "dashboard") {
        // if (pageName === "login") {
        //     return new LoginPage(this.page);
        // }

        // if (pageName === "dashboard") {
        //     return new DashboardPage(this.page);

        //singleton
        switch (pageName) {
            case "login":
                if (this.loginPage !== null) {
                    return this.loginPage;
                }
                this.loginPage = new LoginPage(this.page);
                return this.loginPage;

            case "dashboard":
                return new DashboardPage(this.page);
        }
    }

}