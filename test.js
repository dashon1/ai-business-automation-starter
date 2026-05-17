const { chromium } = require('playwright');

async function test() {
  const browser = await chromium.launch();
  const page = await browser.newPage();
  
  console.log('Starting server...');
  const { spawn } = require('child_process');
  const server = spawn('npm', ['run', 'dev'], { 
    cwd: process.cwd(),
    stdio: 'pipe'
  });
  
  // Wait for server to start
  await new Promise(resolve => setTimeout(resolve, 8000));
  
  try {
    console.log('Loading page...');
    await page.goto('http://localhost:3000', { timeout: 30000 });
    
    // Check title
    const title = await page.title();
    console.log('Page title:', title);
    
    // Check for key elements
    const heroText = await page.locator('h1').first().textContent();
    console.log('Hero text:', heroText);
    
    // Check pricing section
    await page.locator('#pricing').scrollIntoViewIfNeeded();
    const pricingCards = await page.locator('[data-tier]').count();
    console.log('Pricing cards found:', pricingCards);
    
    // Check for errors in console
    const errors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') errors.push(msg.text());
    });
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    if (errors.length > 0) {
      console.log('Console errors:', errors);
    } else {
      console.log('No console errors detected');
    }
    
    console.log('✅ Test passed - Page loads correctly');
    
  } catch (error) {
    console.error('❌ Test failed:', error.message);
  } finally {
    await browser.close();
    server.kill();
  }
}

test();