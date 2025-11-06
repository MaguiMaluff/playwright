import { test, expect } from '@playwright/test';

test('Buscar libro en biblioteca', async ({ page }) => {
  await page.goto('https://biblioteca.um.edu.ar/?_gl=1*1x9wc26*_ga*MTU5MTk5NTQyMy4xNzYxODUxOTQy*_ga_S845M31WNT*czE3NjE4NTE5NDIkbzEkZzEkdDE3NjE4NTI2NDYkajU5JGwwJGgw*_ga_90T32KTHPN*czE3NjE4NTE5NDIkbzEkZzEkdDE3NjE4NTI2NDYkajU5JGwwJGgw*_gcl_au*MTM4MDE2OTgxNi4xNzYxODUxOTQy*_ga_5HD6DC6SNB*czE3NjE4NTE5NDIkbzEkZzEkdDE3NjE4NTI2NDYkajU5JGwwJGgw*_ga_MDL65C6SVK*czE3NjE4NTE5NDIkbzEkZzEkdDE3NjE4NTI2NDYkajU5JGwwJGgw&_ga=2.70831059.2107385264.1761851942-1591995423.1761851942');

    const campoBusqueda = page.locator('input[name="q"]');

    await campoBusqueda.fill("UML y Patrones");

    const botonBuscar = page.locator('button#searchsubmit, button[title="Buscar"], button[aria-label="Buscar"]');
    if (await botonBuscar.count() > 0 && await botonBuscar.first().isVisible()) {
      await botonBuscar.first().click();
    } else {
      await campoBusqueda.press('Enter');
    }

    const posibleResultado = page.locator('text=UML y Patrones');
    await expect(posibleResultado.first()).toBeVisible({ timeout: 10000 });

    const count = await page.locator('body').locator('text=UML y Patrones').count();
    expect(count).toBeGreaterThan(0);
});