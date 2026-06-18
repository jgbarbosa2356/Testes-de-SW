import { test, expect } from '@playwright/test';
import { acessarClientes, tirarPrint } from './utils';

test('CT03 - Deve acessar a tela de clientes', async ({ page }) => {
  await acessarClientes(page);

  await expect(page.getByText('Clientes').first()).toBeVisible();
  await expect(page.getByRole('button', { name: /novo cliente/i })).toBeVisible();

  await tirarPrint(page, '03-tela-clientes.png');
});

test('CT04 - Deve pesquisar cliente existente pelo nome', async ({ page }) => {
  await acessarClientes(page);

  await page.getByPlaceholder(/buscar por nome/i).fill('João');

  await expect(page.getByText('João Silva')).toBeVisible();

  await tirarPrint(page, '04-pesquisa-cliente.png');
});

test('CT05 - Deve exibir cliente cadastrado na listagem', async ({ page }) => {
  await acessarClientes(page);

  await expect(page.getByText('João Silva')).toBeVisible();
  await expect(page.getByText('123.456.789-00')).toBeVisible();
  await expect(page.getByText('joao@teste.com')).toBeVisible();

  await tirarPrint(page, '05-listagem-cliente.png');
});

test('CT06 - Deve exibir botão de edição do cliente', async ({ page }) => {
  await acessarClientes(page);

  await expect(page.getByRole('button', { name: /editar/i }).first()).toBeVisible();

  await tirarPrint(page, '06-botao-editar-cliente.png');
});

test('CT07 - Deve exibir opção de mostrar clientes inativos', async ({ page }) => {
  await acessarClientes(page);

  await expect(page.getByText(/mostrar/i)).toBeVisible();
  await expect(page.getByText(/inativos/i)).toBeVisible();

  await tirarPrint(page, '07-mostrar-clientes-inativos.png');
});