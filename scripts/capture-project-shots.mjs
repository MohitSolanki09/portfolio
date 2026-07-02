import { chromium } from "playwright";
import fs from "fs";

const outputDir = "public/images/projects";

const websites = [
    {
        name: "vancouver-lookout",
        url: "https://vancouverlookout.com/",
    },
    {
        name: "mindbuild",
        url: "https://mindbuild.in/",
    },
    {
        name: "sanvicasa-group",
        url: "https://sanvicasagroup.in/",
    },
    {
        name: "varni-chem-impex",
        url: "https://varnichemimpex.com/",
    },
];

if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
}

const browser = await chromium.launch({
    headless: true,
});

const page = await browser.newPage({
    viewport: {
        width: 1440,
        height: 950,
    },
    deviceScaleFactor: 1,
});

for (const site of websites) {
    console.log(`Capturing: ${site.url}`);

    await page.goto(site.url, {
        waitUntil: "networkidle",
        timeout: 60000,
    });

    await page.screenshot({
        path: `${outputDir}/${site.name}.jpg`,
        type: "jpeg",
        quality: 90,
        fullPage: false,
    });

    console.log(`Saved: ${outputDir}/${site.name}.jpg`);
}

await browser.close();

console.log("All screenshots captured successfully.");