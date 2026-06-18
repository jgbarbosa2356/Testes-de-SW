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

test('CT12 - Deve cadastrar um novo cliente', async ({ page }) => {
  await acessarClientes(page);

  const id = gerarIdTeste();
  const nomeCliente = `Cliente Teste N2 ${id}`;
  const emailCliente = `cliente.n2.${id}@teste.com`;
  const cpfCliente = gerarCpfValidoFormatado();

  await page.getByRole('button', { name: /novo cliente/i }).click();

  const modal = page.locator('div[style*="position: fixed"]').last();

  await expect(modal.locator('h3').filter({ hasText: /novo cliente/i })).toBeVisible();

  await modal.locator('input').nth(0).fill(nomeCliente);
  await modal.locator('input').nth(1).fill(cpfCliente);
  await modal.locator('input').nth(2).fill('Mateus Costa');
  await modal.locator('input').nth(3).fill('81999999999');
  await modal.locator('input').nth(4).fill(emailCliente);
  await modal.locator('input').nth(5).fill('Rua Teste N2, 123');

  await modal.getByRole('button', { name: /salvar/i }).click();

  await expect(page.getByText(nomeCliente)).toBeVisible();
  await expect(page.getByText(emailCliente)).toBeVisible();

  await tirarPrint(page, '12-cadastro-cliente.png');
});

test('CT13 - Deve editar um cliente cadastrado', async ({ page }) => {
  await acessarClientes(page);

  const id = gerarIdTeste();
  const nomeCliente = `Cliente Editar N2 ${id}`;
  const nomeEditado = `Cliente Editado N2 ${id}`;
  const emailCliente = `cliente.editar.${id}@teste.com`;
  const emailEditado = `cliente.editado.${id}@teste.com`;
  const cpfCliente = gerarCpfValidoFormatado();

  await page.getByRole('button', { name: /novo cliente/i }).click();

  let modal = page.locator('div[style*="position: fixed"]').last();

  await expect(modal.locator('h3').filter({ hasText: /novo cliente/i })).toBeVisible();

  await modal.locator('input').nth(0).fill(nomeCliente);
  await modal.locator('input').nth(1).fill(cpfCliente);
  await modal.locator('input').nth(2).fill('Mateus Costa');
  await modal.locator('input').nth(3).fill('81999999999');
  await modal.locator('input').nth(4).fill(emailCliente);
  await modal.locator('input').nth(5).fill('Rua Cliente Antes, 100');

  await modal.getByRole('button', { name: /salvar/i }).click();

  await expect(page.getByText(nomeCliente)).toBeVisible();

  const linhaCliente = page.locator('tr', { hasText: nomeCliente }).first();

  await linhaCliente.getByRole('button', { name: /editar/i }).click();

  modal = page.locator('div[style*="position: fixed"]').last();

  await expect(modal.locator('h3').filter({ hasText: /editar cliente/i })).toBeVisible();

  await modal.locator('input').nth(0).fill(nomeEditado);
  await modal.locator('input').nth(3).fill('81988888888');
  await modal.locator('input').nth(4).fill(emailEditado);
  await modal.locator('input').nth(5).fill('Rua Cliente Editado, 200');

  await modal.getByRole('button', { name: /salvar/i }).click();

  await expect(page.getByText(nomeEditado)).toBeVisible();
  await expect(page.getByText(emailEditado)).toBeVisible();

  await tirarPrint(page, '13-edicao-cliente.png');
});

test('CT14 - Deve cadastrar um novo produto', async ({ page }) => {
  await acessarProdutos(page);

  const id = gerarIdTeste();
  const tipoProduto = `Produto Teste N2 ${id}`;

  await page.getByRole('button', { name: /novo produto/i }).click();

  const modal = page.locator('div[style*="position: fixed"]').last();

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

  await tirarPrint(page, '14-cadastro-produto.png');
});

test('CT15 - Deve editar um produto cadastrado', async ({ page }) => {
  await acessarProdutos(page);

  const id = gerarIdTeste();
  const tipoProduto = `Produto Editar N2 ${id}`;
  const tipoEditado = `Produto Editado N2 ${id}`;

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

  await linhaProduto.getByRole('button', { name: /editar/i }).click();

  modal = page.locator('div[style*="position: fixed"]').last();

  await expect(modal.locator('h3').filter({ hasText: /editar produto/i })).toBeVisible();

  await modal.locator('input').nth(0).fill(tipoEditado);
  await modal.locator('input').nth(1).fill('20');
  await modal.locator('input').nth(2).fill('30');
  await modal.locator('input').nth(3).fill('600');
  await modal.locator('input').nth(4).fill('CX');

  await modal.getByRole('button', { name: /salvar/i }).click();

  await expect(page.getByText(tipoEditado)).toBeVisible();

  await tirarPrint(page, '15-edicao-produto.png');
});