import { test, expect } from '@playwright/test';
import { acessarClientes, acessarProdutos, tirarPrint } from './utils';

function gerarCpfValidoFormatado() {
  const n = Array.from({ length: 9 }, () => Math.floor(Math.random() * 10));

  let d1 = 0;
  for (let i = 0; i < 9; i++) {
    d1 += n[i] * (10 - i);
  }
  d1 = 11 - (d1 % 11);
  d1 = d1 >= 10 ? 0 : d1;

  let d2 = 0;
  for (let i = 0; i < 9; i++) {
    d2 += n[i] * (11 - i);
  }
  d2 += d1 * 2;
  d2 = 11 - (d2 % 11);
  d2 = d2 >= 10 ? 0 : d2;

  const cpf = [...n, d1, d2].join('');

  return `${cpf.slice(0, 3)}.${cpf.slice(3, 6)}.${cpf.slice(6, 9)}-${cpf.slice(9, 11)}`;
}

function gerarIdTeste() {
  return `${Date.now()}${Math.floor(Math.random() * 1000)}`;
}

test('CT16 - Deve inativar um cliente cadastrado', async ({ page }) => {
  await acessarClientes(page);

  const id = gerarIdTeste();
  const nomeCliente = `Cliente Excluir N2 ${id}`;
  const emailCliente = `cliente.excluir.${id}@teste.com`;
  const cpfCliente = gerarCpfValidoFormatado();

  await page.getByRole('button', { name: /novo cliente/i }).click();

  let modal = page.locator('div[style*="position: fixed"]').last();

  await expect(modal.locator('h3').filter({ hasText: /novo cliente/i })).toBeVisible();

  await modal.locator('input').nth(0).fill(nomeCliente);
  await modal.locator('input').nth(1).fill(cpfCliente);
  await modal.locator('input').nth(2).fill('Mateus Costa');
  await modal.locator('input').nth(3).fill('81999999999');
  await modal.locator('input').nth(4).fill(emailCliente);
  await modal.locator('input').nth(5).fill('Rua Teste Exclusao, 123');

  await modal.getByRole('button', { name: /salvar/i }).click();

  await expect(page.getByText(nomeCliente)).toBeVisible();

  const linhaCliente = page.locator('tr', { hasText: nomeCliente }).first();

  await expect(linhaCliente).toBeVisible();

  await linhaCliente.getByRole('button', { name: /inativar/i }).click();

  await expect(page.getByText(nomeCliente)).not.toBeVisible();

  await tirarPrint(page, '16-inativar-cliente.png');

  await page.locator('input[type="checkbox"]').check();

  await expect(page.getByText(nomeCliente)).toBeVisible();

  const linhaClienteInativo = page.locator('tr', { hasText: nomeCliente }).first();

  await expect(linhaClienteInativo.getByRole('button', { name: /reativar/i })).toBeVisible();

  await tirarPrint(page, '16-cliente-inativo-listado.png');
});

test('CT17 - Deve inativar um produto cadastrado', async ({ page }) => {
  await acessarProdutos(page);

  const id = gerarIdTeste();
  const tipoProduto = `Produto Excluir N2 ${id}`;

  await page.getByRole('button', { name: /novo produto/i }).click();

  let modal = page.locator('div[style*="position: fixed"]').last();

  await expect(modal.locator('h3').filter({ hasText: /novo produto/i })).toBeVisible();

  await modal.locator('input').nth(0).fill(tipoProduto);
  await modal.locator('input').nth(1).fill('10');
  await modal.locator('input').nth(2).fill('25');
  await modal.locator('input').nth(3).fill('250');
  await modal.locator('input').nth(4).fill('UN');

  const selectCategoria = modal.locator('select');

  if (await selectCategoria.count() > 0) {
    await selectCategoria.selectOption({ index: 1 });
  }

  await modal.getByRole('button', { name: /salvar/i }).click();

  await expect(page.getByText(tipoProduto)).toBeVisible();

  const linhaProduto = page.locator('tr', { hasText: tipoProduto }).first();

  await expect(linhaProduto).toBeVisible();

  await linhaProduto.getByRole('button', { name: /inativar/i }).click();

  await expect(page.getByText(tipoProduto)).not.toBeVisible();

  await tirarPrint(page, '17-inativar-produto.png');

  await page.locator('input[type="checkbox"]').check();

  await expect(page.getByText(tipoProduto)).toBeVisible();

  const linhaProdutoInativo = page.locator('tr', { hasText: tipoProduto }).first();

  await expect(linhaProdutoInativo.getByRole('button', { name: /reativar/i })).toBeVisible();

  await tirarPrint(page, '17-produto-inativo-listado.png');
});