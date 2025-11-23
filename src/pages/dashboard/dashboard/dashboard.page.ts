import { Page } from "@playwright/test";

export class DashboardPage {

    constructor(private page: Page) {
        this.page = page;
    }

    async getMenuItem(){
        return this.page.getByRole('menuitem', { name: 'Howdy, PWA Student' })
    }

    async getDashboardHeading(){
        return this.page.getByRole('heading', { name: 'Dashboard' });
    }

    async verifyCollapsibleBlockVisible(): Promise<boolean> {
        const headings = ['Activity', 'At a Glance', 'Site Health Status'];

            let isVisible = true;
            for (const heading of headings) {
                isVisible = await this.page.getByRole('heading', { name: heading }).isVisible();
                if (isVisible === false){
                    console.error('Error verifying dashboard collapsible block:', heading);
                    return isVisible;
                }                    
            }
            return isVisible;
    }
}
