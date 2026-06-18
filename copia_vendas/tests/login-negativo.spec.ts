import { test, expect } from '@playwright/test';
import { tirarPrint } from './utils';

test('CT02 - Não deve permitir login com senha inválida', async ({ page }) => {
  await page.goto('http://localhost:5173');

  await page.locator('input[type="email"]').fill('admin@vendas.com');
  await page.locator('input[type="password"]').fill('senha_errada');

  await page.locator('button').filter({ hasText: /entrar/i }).click();

  await page.waitForTimeout(1500);

  await expect(page).not.toHaveURL(/dashboard/);
  await expect(page.locator('input[type="email"]')).toBeVisible();
  await expect(page.locator('input[type="password"]')).toBeVisible();

  await tirarPrint(page, '02-login-senha-invalida.png');
});