import { expect, type Page } from '@playwright/test';
import { mkdirSync } from 'fs';

export async function login(page: Page) {
  await page.goto('http://localhost:5173');

  await page.locator('input[type="email"]').fill('admin@vendas.com');
  await page.locator('input[type="password"]').fill('admin123');

  await page.locator('button').filter({ hasText: /entrar/i }).click();

  await expect(page.getByText('Controle de Vendas')).toBeVisible();
}

export async function acessarClientes(page: Page) {
  await login(page);

  await page.getByText('Clientes').first().click();

  await expect(page.getByRole('button', { name: /novo cliente/i })).toBeVisible();
}

export async function acessarProdutos(page: Page) {
  await login(page);

  await page.getByText('Produtos').first().click();

  await expect(page.getByRole('button', { name: /novo produto/i })).toBeVisible();
}

export async function tirarPrint(page: Page, nomeArquivo: string) {
  mkdirSync('evidencias', { recursive: true });

  await page.screenshot({
    path: `evidencias/${nomeArquivo}`,
    fullPage: true,
  });
}