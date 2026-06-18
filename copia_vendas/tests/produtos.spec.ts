import { test, expect } from '@playwright/test';
import { acessarProdutos, tirarPrint } from './utils';

test('CT08 - Deve acessar a tela de produtos', async ({ page }) => {
  await acessarProdutos(page);

  await expect(page.getByText('Produtos').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /novo produto/i })).toBeVisible();

  await tirarPrint(page, '08-tela-produtos.png');
});

test('CT09 - Deve exibir as colunas da tabela de produtos', async ({ page }) => {
  await acessarProdutos(page);

  await expect(page.locator('th').filter({ hasText: 'Tipo' })).toBeVisible();
  await expect(page.locator('th').filter({ hasText: 'Qtd' })).toBeVisible();
  await expect(page.locator('th').filter({ hasText: 'Valor Unit.' })).toBeVisible();
  await expect(page.locator('th').filter({ hasText: 'Valor Total' })).toBeVisible();
  await expect(page.locator('th').filter({ hasText: 'Unidade' })).toBeVisible();
  await expect(page.locator('th').filter({ hasText: 'Categoria' })).toBeVisible();
  await expect(page.locator('th').filter({ hasText: 'Ações' })).toBeVisible();

  await tirarPrint(page, '09-colunas-produtos.png');
});

test('CT10 - Deve abrir o modal de novo produto', async ({ page }) => {
  await acessarProdutos(page);

  await page.getByRole('button', { name: /novo produto/i }).click();

  await expect(page.locator('h3').filter({ hasText: /novo produto/i })).toBeVisible();
  await expect(page.getByRole('button', { name: /cancelar/i })).toBeVisible();

  await tirarPrint(page, '10-modal-novo-produto.png');
});

test('CT11 - Deve fechar o modal de produto ao cancelar', async ({ page }) => {
  await acessarProdutos(page);

  await page.getByRole('button', { name: /novo produto/i }).click();

  await expect(page.locator('h3').filter({ hasText: /novo produto/i })).toBeVisible();

  await page.getByRole('button', { name: /cancelar/i }).click();

  await expect(page.locator('h3').filter({ hasText: /novo produto/i })).not.toBeVisible();

  await tirarPrint(page, '11-cancelar-modal-produto.png');
});