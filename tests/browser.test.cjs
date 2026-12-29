const {chromium}=require("playwright");
const {spawn}=require("node:child_process");
const assert=require("node:assert/strict");
const {calcs}=require("../calculators.js");
const server=spawn("python",["-m","http.server","8765","--bind","127.0.0.1"],{cwd:require("node:path").resolve(__dirname,".."),stdio:"ignore"});
(async()=>{let browser;try{
await new Promise(r=>setTimeout(r,600));
browser=await chromium.launch({...(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{}),headless:true,args:["--no-sandbox"]});
let context=await browser.newContext({viewport:{width:390,height:844},isMobile:true,deviceScaleFactor:1,hasTouch:true});
let page=await context.newPage();let errors=[];page.on("pageerror",e=>errors.push(e.message));
await page.goto("http://127.0.0.1:8765/");await page.locator(".category").first().waitFor();assert.equal(await page.locator(".category").count(),12);
assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390);
await page.screenshot({path:"/tmp/aquacalc-mobile.png",fullPage:true});
await page.locator("#search").fill("reject TDS");assert.ok(await page.locator("#search-results .tool-card").count()>0);
await page.locator("#search-results .tool-card").first().click();await page.getByRole("button",{name:"Calculate",exact:true}).click();assert.match(await page.locator(".result-grid").innerText(),/1,460/);
await page.getByRole("button",{name:"Save result"}).click();await page.getByRole("button",{name:"History",exact:false}).last().click();await page.locator(".history-card").first().waitFor();await page.getByRole("button",{name:"Open",exact:true}).click();await page.locator(".result-grid").waitFor();assert.match(await page.locator(".result-grid").innerText(),/1,460/);
await page.locator("#field-permeate").fill("9000");await page.getByRole("button",{name:"Calculate",exact:true}).click();assert.match(await page.locator(".error").innerText(),/lower than feed/);
await page.getByRole("button",{name:"Reset example"}).click();await page.getByRole("button",{name:"Calculate",exact:true}).click();await page.screenshot({path:"/tmp/aquacalc-result.png",fullPage:true});
for(const c of calcs){await page.goto("http://127.0.0.1:8765/#calc/"+c.id);await page.getByRole("heading",{name:c.name,exact:true}).waitFor();await page.getByRole("button",{name:"Calculate",exact:true}).click();assert.ok(await page.locator(".result-item").count()>0,c.id);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),390,c.id+" overflow")}
await page.goto("http://127.0.0.1:8765/#calc/pump-power");await page.getByRole("button",{name:"Calculate",exact:true}).click();await page.getByRole("button",{name:"WhatsApp share"}).waitFor();await page.evaluate(()=>{window.print=()=>window.__printed=true});await page.getByRole("button",{name:"Print / Save PDF"}).click();await page.waitForFunction(()=>window.__printed===true);assert.match(await page.locator("#print-report").textContent(),/AQUAPURE SOLUTIONS/);assert.match(await page.locator("#print-report").textContent(),/Engineering assumptions/);
await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
await context.setOffline(true);await page.goto("http://127.0.0.1:8765/#calc/dose");await page.reload();await page.getByRole("button",{name:"Calculate",exact:true}).click();assert.ok(await page.locator(".result-item").count()>0);
await context.setOffline(false);await page.reload();
let desktop=await browser.newPage({viewport:{width:1366,height:900}});await desktop.goto("http://127.0.0.1:8765/");await desktop.locator(".category").first().waitFor();await desktop.screenshot({path:"/tmp/aquacalc-desktop.png",fullPage:true});assert.equal(await desktop.evaluate(()=>document.documentElement.scrollWidth),1366);
assert.deepEqual(errors,[]);console.log("Browser checks passed: all calculators, mobile width, history, validation, search, offline reload, desktop width.");
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.kill()}})();
