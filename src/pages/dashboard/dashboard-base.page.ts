import { Page } from '@playwright/test';
import { BasePage } from '../base.page';


export class DashboardBasePage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get dashboardBaseLocs() {
        return {
            toolbar: {
                logo: "",
                barSiteName: "",
                statusBadge: "",
                barUpdate: "",
                barComment: "",
                barNewContent: "",
                barMyAccount: this.page.getByRole('menuitem', { name: 'Howdy, PWA Student' })
            }
        }
    }
}