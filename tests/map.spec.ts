import { test, expect } from '@playwright/test';

test.describe('Map Application', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('http://localhost:5173');
    });

    test('should render the map', async ({ page }) => {
        // Check if map container exists
        const mapContainer = page.locator('.maplibregl-map');
        await expect(mapContainer).toBeVisible({ timeout: 10000 });

        // Check if canvas is present
        const canvas = page.locator('canvas.maplibregl-canvas');
        await expect(canvas).toBeVisible();
    });

    test('should toggle sidebar', async ({ page }) => {
        const sidebar = page.locator('nav').first().locator('..'); // Get parent of nav (Sidebar container)

        // Initial state: Open (w-64)
        await expect(sidebar).toHaveClass(/w-64/);

        // Click toggle button
        const toggleBtn = page.getByLabel('Toggle Sidebar');
        await toggleBtn.click();

        // Should be closed (w-16)
        await expect(sidebar).toHaveClass(/w-16/);

        // Click again to open
        await toggleBtn.click();
        await expect(sidebar).toHaveClass(/w-64/);
    });

    test('should activate search tool', async ({ page }) => {
        const searchBtn = page.getByTitle('Search'); // Title is only visible when closed? No, logic says title={!isSidebarOpen ? item.label : undefined}
        // But text "Search" is visible when open.

        // Click Search button in nav
        await page.getByText('Search').click();

        // Search input should appear
        const searchInput = page.getByPlaceholder('Search places...');
        await expect(searchInput).toBeVisible();
    });

    test('should have zoom controls', async ({ page }) => {
        const zoomIn = page.getByTitle('Zoom In');
        const zoomOut = page.getByTitle('Zoom Out');

        await expect(zoomIn).toBeVisible();
        await expect(zoomOut).toBeVisible();
    });
});
