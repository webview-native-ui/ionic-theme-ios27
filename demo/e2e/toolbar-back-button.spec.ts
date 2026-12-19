import { expect, test } from '@playwright/test';

test('toolbar back buttons keep their own inset only outside ion-buttons', async ({ page }) => {
  await page.goto('/main/index');
  await page.evaluate(() => {
    document.body.insertAdjacentHTML(
      'beforeend',
      `<ion-toolbar id="back-button-probe" class="ios">
        <ion-buttons slot="start">
          <ion-back-button default-href="/"></ion-back-button>
          <app-back-button><ion-back-button default-href="/"></ion-back-button></app-back-button>
        </ion-buttons>
        <ion-back-button slot="end" default-href="/"></ion-back-button>
      </ion-toolbar>`,
    );
  });

  const toolbar = page.locator('#back-button-probe');
  await expect(toolbar.locator('ion-buttons > ion-back-button')).toHaveCSS('margin-inline', '0px');
  await expect(toolbar.locator('app-back-button ion-back-button')).toHaveCSS('margin-inline', '0px');
  await expect(toolbar.locator(':scope > ion-back-button')).toHaveCSS('margin-inline', '12px');
});
