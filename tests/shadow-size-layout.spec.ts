import { expect, test } from '@playwright/test';
import { expectNoMajorErrors, openLocal } from './helpers';

test.describe('影子大小動畫版面', { tag: '@basic' }, () => {
  test('手機寬度示意圖在滑桿之上，且模式切換不大幅位移', async ({ page }, testInfo) => {
    await page.setViewportSize({ width: 390, height: 844 });
    const errors = await openLocal(page, '/animations/shadow-size.html', testInfo);

    const visual = page.locator('.visual');
    const controls = page.locator('.controls');
    await expect(visual).toBeVisible();
    await expect(controls).toBeVisible();

    const beforeVisual = await visual.boundingBox();
    const beforeControls = await controls.boundingBox();
    expect(beforeVisual).not.toBeNull();
    expect(beforeControls).not.toBeNull();
    expect(beforeVisual!.y).toBeLessThan(beforeControls!.y);
    expect(beforeVisual!.y).toBeLessThan(700);

    await page.getByRole('button', { name: /影子在地面/ }).click();
    await expect(page.locator('#lampH')).toBeEnabled();

    const afterVisual = await visual.boundingBox();
    expect(afterVisual).not.toBeNull();
    expect(Math.abs(afterVisual!.y - beforeVisual!.y)).toBeLessThan(24);

    await page.getByRole('slider', { name: /光源→物體/ }).focus();
    await expect(page.getByRole('slider', { name: /光源→物體/ })).toBeFocused();

    await expectNoMajorErrors(errors);
  });
});
