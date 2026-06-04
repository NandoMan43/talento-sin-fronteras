// @ts-check
const { test, expect } = require('@playwright/test')

const password = 'E2ePassword123!'

function emailUnico() {
  return `e2e-${Date.now()}@talento.test`
}

test.describe('Flujos de autenticación y portafolio', () => {
  test('Usuario puede registrarse y ver su nombre en la navbar', async ({ page }) => {
    const nombre = 'Usuario E2E Registro'
    const email = emailUnico()

    await page.goto('/register')
    await page.getByLabel('Nombre').fill(nombre)
    await page.getByLabel('Correo electrónico').fill(email)
    await page.getByLabel('Contraseña', { exact: true }).fill(password)
    await page.getByRole('button', { name: 'Registrarse' }).click()

    await expect(page).toHaveURL(/\/portfolio/)
    await expect(page.getByRole('heading', { name: /Talento latinoamericano/i })).toBeVisible()
    await expect(page.locator('header').getByText(nombre)).toBeVisible()
  })

  test('Usuario puede iniciar sesión con credenciales válidas', async ({ page }) => {
    const nombre = 'Usuario E2E Login'
    const email = emailUnico()

    await page.goto('/register')
    await page.getByLabel('Nombre').fill(nombre)
    await page.getByLabel('Correo electrónico').fill(email)
    await page.getByLabel('Contraseña', { exact: true }).fill(password)
    await page.getByRole('button', { name: 'Registrarse' }).click()
    await expect(page).toHaveURL(/\/portfolio/)

    await page.getByRole('button', { name: 'Salir' }).click()
    await page.goto('/login')
    await page.getByLabel('Correo electrónico').fill(email)
    await page.getByLabel('Contraseña', { exact: true }).fill(password)
    await page.getByRole('button', { name: 'Entrar' }).click()

    await expect(page).toHaveURL(/\/portfolio/)
    await expect(page.locator('header').getByText(nombre)).toBeVisible()
  })

  test('Usuario autenticado puede crear un proyecto y verlo en el portafolio', async ({ page }) => {
    const nombre = 'Usuario E2E Proyecto'
    const email = emailUnico()
    const tituloProyecto = `Proyecto E2E ${Date.now()}`

    await page.goto('/register')
    await page.getByLabel('Nombre').fill(nombre)
    await page.getByLabel('Correo electrónico').fill(email)
    await page.getByLabel('Contraseña', { exact: true }).fill(password)
    await page.getByRole('button', { name: 'Registrarse' }).click()
    await expect(page).toHaveURL(/\/portfolio/)

    await page.getByRole('link', { name: 'Nuevo proyecto' }).click()
    await expect(page).toHaveURL(/\/portfolio\/nuevo/)
    await page.getByLabel('Título').fill(tituloProyecto)
    await page.getByLabel('Descripción').fill('Descripción generada por prueba E2E')
    await page.getByRole('button', { name: 'Publicar proyecto' }).click()

    await expect(page).toHaveURL(/\/portfolio/)
    await expect(page.getByRole('heading', { name: tituloProyecto, level: 3 })).toBeVisible()
  })
})
