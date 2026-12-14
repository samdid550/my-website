const { chromium } = require("playwright");
const assert = require("node:assert/strict");
const fs = require("node:fs");
(async () => {
 const browser = await chromium.launch({headless:true});
 const base = process.env.QA_BASE_URL || "http://127.0.0.1:4173";
 fs.mkdirSync("qa-results",{recursive:true});
 try {
 for (const viewport of [{width:1440,height:900},{width:390,height:844}]) {
 const page = await browser.newPage({viewport});
 const errors=[];
 page.on("pageerror",e=>errors.push(e.message));
 for(const route of ["/","/cursos","/educacion-canadiense","/inteligencia-artificial","/ingles","/en/","/en/courses","/en/canadian-education","/en/ai","/en/english"]) {
 const response=await page.goto(base+route);
 assert(response && response.ok(),route+" HTTP failure");
 await page.locator("main h1").waitFor();
 assert.equal(await page.locator("html").getAttribute("lang"),route.startsWith("/en")?"en":"es");
 assert(await page.locator("main h1").innerText() !== "");
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1),route+" horizontal overflow");
 await page.screenshot({path:"qa-results/"+viewport.width+"-"+(route.replace(/[^a-z0-9]+/gi,"-")||"home")+".png",fullPage:true});
 console.log("PASS",viewport.width,route);
 }
 await page.goto(base+"/");
 if(viewport.width<1024) await page.getByRole("button",{name:"Menú",exact:true}).click();
 await page.getByRole("navigation").first().getByRole("link",{name:"Cursos profesionales",exact:true}).click();
 await page.waitForURL("**/cursos");
 await page.getByRole("link",{name:"EN",exact:true}).click();
 await page.waitForURL("**/en/courses");
 assert.deepEqual(errors,[]);
 await page.close();
 }
 } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
