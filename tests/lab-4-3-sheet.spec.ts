import { expect, test, type Page, type TestInfo } from "@playwright/test";
import fs from "node:fs";
import path from "node:path";

const SHEET = "/sections/lab-4-3-sheet.html";

/** 本頁關鍵教學標記（隨內容演進可調整；CI 測的是 checkout 當版） */
const LAB_SHEET_MARKERS = [
  "必交",
  "誤差提醒",
  "最小、最亮",
  "如果你是老師",
  "拍照／上傳",
  "透鏡組",
  "第一次實像",
];

const viewports = [
  { name: "手機375", width: 375, height: 812 },
  { name: "平板768", width: 768, height: 1024 },
  { name: "桌面1280", width: 1280, height: 800 },
];

async function openLabSheet(page: Page) {
  await page.route("https://api.github.com/**", (route) => route.abort());
  await page.route("https://gist.githubusercontent.com/**", (route) => route.abort());
  const response = await page.goto(SHEET);
  expect(response?.ok()).toBeTruthy();
  expect(new URL(page.url()).hostname).toBe("127.0.0.1");
  await page.waitForLoadState("networkidle");
  await expect.poll(async () => page.locator("#p-d").count(), { timeout: 15_000 }).toBe(1);
}

async function waitForSheetReady(page: Page) {
  await openLabSheet(page);
  for (const text of LAB_SHEET_MARKERS) {
    await expect(page.getByText(text, { exact: false }).first()).toBeVisible({ timeout: 12_000 });
  }
  await page.waitForFunction(() => {
    const imgs = Array.from(document.querySelectorAll<HTMLImageElement>(".lab-sheet img")).filter(
      (img) => img.getAttribute("src") && !img.classList.contains("sheet-photo-preview")
    );
    return imgs.length > 0 && imgs.every((img) => img.complete && img.naturalWidth > 0);
  });
  await expect(page.locator(".sheet-result").first()).toBeVisible();
  await expect(page.locator(".sheet-photo[data-photo-id]").first()).toBeVisible();
}

function pdfPageCount(buffer: Buffer): number {
  const raw = buffer.toString("latin1");
  const matches = raw.match(/\/Type\s*\/Page\b/g);
  return matches ? matches.length : 0;
}

function ensureArtifactDir(testInfo: TestInfo) {
  const dir = path.join(testInfo.outputDir, "lab-4-3-sheet");
  fs.mkdirSync(dir, { recursive: true });
  return dir;
}

async function attachPdf(testInfo: TestInfo, name: string, buffer: Buffer) {
  const dir = ensureArtifactDir(testInfo);
  const filePath = path.join(dir, name);
  fs.writeFileSync(filePath, buffer);
  await testInfo.attach(name, { body: buffer, contentType: "application/pdf" });
  return { filePath, pages: pdfPageCount(buffer) };
}

test.describe("4-3 實驗學習單", { tag: "@lecture" }, () => {
  test.use({ serviceWorkers: "block" });

  test("關鍵標記可見、無主控台錯誤", async ({ page }) => {
    await waitForSheetReady(page);
    await expect(page.getByRole("heading", { name: "透鏡的成像觀察" })).toBeVisible();
    await expect(page.locator("#p-a")).toBeVisible();
    await expect(page.locator("#p-b")).toBeVisible();
    await expect(page.locator("#p-c")).toBeVisible();
    await expect(page.locator("#p-d")).toBeVisible();
    const consoleErrors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") consoleErrors.push(msg.text());
    });
    await page.reload();
    await waitForSheetReady(page);
    expect(consoleErrors.filter((t) => !/favicon/i.test(t))).toEqual([]);
  });

  test("列印 PDF：A4／B4 頁數與 #p-d 換頁、答案詳解同頁", async ({ page }, testInfo) => {
    test.setTimeout(90_000);
    await waitForSheetReady(page);
    await page.emulateMedia({ media: "print" });

    const printLayout = await page.evaluate(() => {
      const pd = document.querySelector("#p-d");
      const answer = document.querySelector(".sheet-answer-line");
      const explain = document.querySelector(".sheet-explain-grow");
      const stem = document.querySelector(".sheet-write-stem");
      if (!pd || !answer || !explain || !stem) return { ok: false as const, reason: "missing nodes" };
      const pdStyle = getComputedStyle(pd);
      const breakBefore = pdStyle.breakBefore || pdStyle.pageBreakBefore;
      const a = answer.getBoundingClientRect();
      const e = explain.getBoundingClientRect();
      const pageH = 1050;
      const aPage = Math.floor((a.top + window.scrollY) / pageH);
      const ePage = Math.floor((e.top + window.scrollY) / pageH);
      return {
        ok: true as const,
        breakBefore,
        answerExplainSamePage: aPage === ePage,
        stemBottom: stem.getBoundingClientRect().bottom + window.scrollY,
        answerTop: a.top + window.scrollY,
      };
    });
    expect(printLayout.ok).toBe(true);
    if (printLayout.ok) {
      expect(String(printLayout.breakBefore)).toMatch(/page|always/i);
      expect(printLayout.answerExplainSamePage).toBe(true);
    }

    await page.emulateMedia({ media: "print" });
    const a4Buf = await page.pdf({ format: "A4", printBackground: true, preferCSSPageSize: true });
    const b4Buf = await page.pdf({
      width: "250mm",
      height: "353mm",
      printBackground: true,
      preferCSSPageSize: true,
    });

    const a4 = await attachPdf(testInfo, "lab-4-3-sheet-a4.pdf", Buffer.from(a4Buf));
    const b4 = await attachPdf(testInfo, "lab-4-3-sheet-b4.pdf", Buffer.from(b4Buf));

    expect(a4.pages).toBeGreaterThanOrEqual(2);
    expect(a4.pages).toBeLessThanOrEqual(8);
    expect(b4.pages).toBeGreaterThanOrEqual(2);
    expect(b4.pages).toBeLessThanOrEqual(7);

    const metrics = {
      sheet: SHEET,
      a4Pages: a4.pages,
      b4Pages: b4.pages,
      generatedAt: new Date().toISOString(),
    };
    const dir = ensureArtifactDir(testInfo);
    fs.writeFileSync(path.join(dir, "print-metrics.json"), JSON.stringify(metrics, null, 2));
    await testInfo.attach("print-metrics.json", {
      body: Buffer.from(JSON.stringify(metrics, null, 2)),
      contentType: "application/json",
    });

    test.info().annotations.push({ type: "A4 pages", description: String(a4.pages) });
    test.info().annotations.push({ type: "B4 pages", description: String(b4.pages) });
  });

  test("拍照上傳：預覽出現且清除後恢復占位", async ({ page }) => {
    await waitForSheetReady(page);
    const slot = page.locator('.sheet-photo[data-photo-id="4-3-convex-gt2f"]');
    const input = slot.locator('input[type="file"]');
    const preview = slot.locator(".sheet-photo-preview");
    const placeholder = slot.locator(".sheet-photo-placeholder");
    await expect(placeholder).toBeVisible();
    await expect(preview).toBeHidden();

    // 1×1 PNG
    const png = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==",
      "base64"
    );
    await input.setInputFiles({ name: "sample.png", mimeType: "image/png", buffer: png });
    await expect.poll(async () => preview.getAttribute("src")).toMatch(/^data:image\//);
    await expect(preview).toBeVisible();
    await expect(slot).toHaveClass(/has-photo/);

    await slot.getByRole("button", { name: "清除" }).click();
    await expect(preview).toBeHidden();
    await expect(placeholder).toBeVisible();
  });

  for (const vp of viewports) {
    test(`RWD ${vp.name}：無水平溢出、組員表與 #p-d 可見`, async ({ page }, testInfo) => {
      await page.setViewportSize({ width: vp.width, height: vp.height });
      await waitForSheetReady(page);
      const overflow = await page.evaluate(() => ({
        doc: document.documentElement.scrollWidth - document.documentElement.clientWidth,
        body: document.body.scrollWidth - document.body.clientWidth,
      }));
      expect(overflow.doc).toBeLessThanOrEqual(2);
      expect(overflow.body).toBeLessThanOrEqual(2);
      await expect(page.locator(".sheet-members")).toBeVisible();
      await expect(page.locator("#p-d")).toBeVisible();
      await expect(page.locator("#p-a .diagram")).toBeVisible();
      // 頁面刻意有兩組結果格（凸透鏡／凹透鏡）；不可用單一 .sheet-result-grid（strict mode）
      const resultGrids = page.locator(".sheet-result-grid");
      await expect(resultGrids).toHaveCount(2);
      await expect(page.getByLabel("凸透鏡成像結果")).toBeVisible();
      await expect(page.getByLabel("凹透鏡成像結果")).toBeVisible();
      const shot = await page.screenshot({ fullPage: true });
      await testInfo.attach(`rwd-${vp.name}.png`, { body: shot, contentType: "image/png" });
      fs.writeFileSync(path.join(ensureArtifactDir(testInfo), `rwd-${vp.name}.png`), shot);
    });
  }
});
