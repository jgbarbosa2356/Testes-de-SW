import { test, expect } from '@playwright/test';
import { login, tirarPrint } from './utils';

test('CT01 - Deve realizar login válido e acessar o dashboard', async ({ page }) => {
  await login(page);

  await expect(page.getByText('Clientes').first()).toBeVisible();
  await expect(page.getByText('Fornecedores').first()).toBeVisible();
  await expect(page.getByText('Produtos').first()).toBeVisible();

  await tirarPrint(page, '01-login-dashboard.png');
});