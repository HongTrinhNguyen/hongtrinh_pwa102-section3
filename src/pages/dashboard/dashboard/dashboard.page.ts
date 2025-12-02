import { expect, Page } from "@playwright/test";
import { DashboardBasePage } from "../dashboard-base.page";

export class DashboardPage extends DashboardBasePage {


    constructor(page: Page) {
        super(page);
    }

    get dashboardLocs() {
        return {
            // headingDashboard: this.page.getByRole('heading', { name: 'Dashboard' }),
            // collapsibleBlocks: {
            //     siteHealthStatus: "",
            //     activity: "",
            //     atAGlance: "",
            //     wordPressEventAndNews: "",
            //     quickDraft: ""
            // },
            byName: (name: string) => this.page.getByRole('heading', { name: `${name}` })
        }
    }
    getCollapsibleBlockLocators() {
        const headings = ['Activity', 'At a Glance', 'Site Health Status'];
        return headings.map(heading => this.dashboardLocs.byName(heading));
    }
}