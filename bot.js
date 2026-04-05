const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext({
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/123.0.0.0 Safari/537.36'
  });
  const page = await context.newPage();
  const url = 'https://anime-stream-hub-48.preview.emergentagent.com/';

  console.log('Bot activado. Iniciando sesión de larga duración...');

  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 90000 });

    // Bucle infinito: Se romperá solo cuando GitHub Actions mate el proceso (a las 6h)
    while (true) {
      console.log(`[${new Date().toLocaleTimeString()}] Simulando actividad...`);
      
      // Movimientos humanos
      await page.mouse.wheel(0, Math.floor(Math.random() * 500));
      await page.mouse.move(Math.random() * 800, Math.random() * 600);
      
      // Clic aleatorio para mantener el DOM activo
      await page.click('body', { position: { x: 10, y: 10 } });

      // Espera larga de 1 a 2 minutos entre ráfagas de actividad
      // Esto evita que el servidor detecte un patrón de bot ultra-rápido
      await new Promise(r => setTimeout(r, 60000 + (Math.random() * 60000)));
      
      // Volver arriba para no quedar atrapado al final
      await page.evaluate(() => window.scrollTo(0, 0));
    }
  } catch (e) {
    console.error('Error en el bot:', e);
    process.exit(1);
  }
})();
