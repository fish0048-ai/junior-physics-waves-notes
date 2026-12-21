import { expect, test } from '@playwright/test';
import { expectNoMajorErrors, openLocal } from './helpers';

type El = { sym: string; mp: number | null; bp: number };
type Model = { ELEMENTS: El[]; stateAt: (el: El, t: number) => string };

test('元素物態模型：熔點、沸點與邊界值', { tag: '@basic' }, async ({ page }, testInfo) => {
  const errors = await openLocal(page, '/animations/element-states.html', testInfo);
  await expect(page.getByRole('heading', { level: 1, name: '這個溫度，元素是固、液還是氣？' })).toBeVisible();
  const r = await page.evaluate(() => {
    const M = (window as unknown as { JPWNElementStates: Model }).JPWNElementStates;
    const el = (s: string) => M.ELEMENTS.find((e) => e.sym === s)!;
    return {
      count: M.ELEMENTS.length,
      sane: M.ELEMENTS.every((e) => e.mp === null || e.mp < e.bp),
      ga25: M.stateAt(el('Ga'), 25),
      ga33: M.stateAt(el('Ga'), 33),
      fe33: M.stateAt(el('Fe'), 33),
      hg25: M.stateAt(el('Hg'), 25),
      br25: M.stateAt(el('Br'), 25),
      o25: M.stateAt(el('O'), 25),
      heMp: el('He').mp,
      he270: M.stateAt(el('He'), -270),
      he0: M.stateAt(el('He'), 0),
      gaAtMp: M.stateAt(el('Ga'), el('Ga').mp!),
      gaAtBp: M.stateAt(el('Ga'), el('Ga').bp),
      gaAboveBp: M.stateAt(el('Ga'), el('Ga').bp + 1),
    };
  });
  expect(r.count).toBe(24);
  expect(r.sane).toBe(true);
  expect(r.ga25).toBe('solid');
  expect(r.ga33).toBe('liquid');
  expect(r.fe33).toBe('solid');
  expect(r.hg25).toBe('liquid');
  expect(r.br25).toBe('liquid');
  expect(r.o25).toBe('gas');
  expect(r.heMp).toBeNull();
  expect(r.he270).toBe('liquid');
  expect(r.he0).toBe('gas');
  expect(r.gaAtMp).toBe('melting');
  expect(r.gaAtBp).toBe('boiling');
  expect(r.gaAboveBp).toBe('gas');
  await expectNoMajorErrors(errors);
});

test('元素物態頁：選元素與調溫度後物態正確、粒子大小不變', { tag: '@basic' }, async ({ page }, testInfo) => {
  const errors = await openLocal(page, '/animations/element-states.html', testInfo);
  const state = page.locator('#state-name');
  await expect(page.locator('#el-name')).toHaveText('鎵（Ga）');
  await expect(state).toHaveText('固態');
  await expect(page.locator('#summary')).toContainText('固態 15 種、液態 2 種、氣態 7 種');

  await page.getByRole('button', { name: '手心 33°C' }).click();
  await expect(state).toHaveText('液態');
  await page.getByRole('button', { name: /^Fe 鐵/ }).click();
  await expect(page.locator('#el-name')).toHaveText('鐵（Fe）');
  await expect(state).toHaveText('固態');
  await expect(page.locator('#radius')).toHaveText('不變');

  await page.getByRole('button', { name: '跳到這個元素的熔點' }).click();
  await expect(state).toHaveText('熔化中');
  await page.getByRole('button', { name: '跳到這個元素的沸點' }).click();
  await expect(state).toHaveText('沸騰中');

  // 負面情境：氦常壓下沒有熔點，再冷也不是固態
  await page.getByRole('button', { name: /^He 氦/ }).click();
  await page.getByRole('button', { name: /全範圍/ }).click();
  await page.locator('#temp').fill('-270');
  await expect(state).toHaveText('液態');
  await expect(page.locator('#mp-t')).toHaveText('常壓下無');
  await page.getByRole('button', { name: '跳到這個元素的熔點' }).click();
  await expect(page.locator('#status')).toContainText('沒有熔點');
  await expect(state).not.toHaveText('固態');

  await page.getByRole('button', { name: '重設' }).click();
  await expect(page.locator('#el-name')).toHaveText('鎵（Ga）');
  await expect(page.locator('#temp-out')).toHaveText('25°C');
  await expectNoMajorErrors(errors);
});

test('元素物態頁：網址參數合法時採用，不合法時回到預設', { tag: '@basic' }, async ({ page }, testInfo) => {
  const ok = await openLocal(page, '/animations/element-states.html?el=Fe&t=1538', testInfo);
  await expect(page.locator('#el-name')).toHaveText('鐵（Fe）');
  await expect(page.locator('#state-name')).toHaveText('熔化中');
  await expectNoMajorErrors(ok);

  for (const bad of ['?el=Xx&t=abc', '?el=Na&t=99999', '?el=&t=', '?t=-500']) {
    const errors = await openLocal(page, `/animations/element-states.html${bad}`, testInfo);
    await expect(page.locator('#state-name')).toBeVisible();
    await expect(page.locator('#temp-out')).toHaveText('25°C');
    if (bad.startsWith('?el=Na')) await expect(page.locator('#el-name')).toHaveText('鈉（Na）');
    else await expect(page.locator('#el-name')).toHaveText('鎵（Ga）');
    await expectNoMajorErrors(errors);
  }
});

test('粒子頁：追蹤一顆粒子不改變粒子數與大小', { tag: '@basic' }, async ({ page }, testInfo) => {
  const errors = await openLocal(page, '/animations/particle-energy.html', testInfo);
  const trace = page.getByRole('checkbox', { name: /追蹤一顆粒子/ });
  await expect(page.locator('#trace-note')).toHaveText('未開啟');
  await trace.check();
  await expect(page.locator('#trace-note')).toContainText('大小不變');
  await page.getByRole('button', { name: '播放' }).click();
  await expect(page.locator('#status')).toHaveText('播放中');
  await page.getByRole('button', { name: '看氣態' }).click();
  await page.getByRole('button', { name: '看液態' }).click();
  await expect(page.locator('#count')).toHaveText('28');
  await expect(page.locator('#radius')).toHaveText('相同');
  await trace.uncheck();
  await expect(page.locator('#trace-note')).toHaveText('未開啟');
  await page.getByRole('button', { name: '重設' }).click();
  await expect(trace).not.toBeChecked();
  await expectNoMajorErrors(errors);
});

test('影子頁：顯示影子是物體幾倍，地面模式不顯示倍率', { tag: '@basic' }, async ({ page }, testInfo) => {
  const errors = await openLocal(page, '/animations/shadow-size.html', testInfo);
  await page.getByRole('button', { name: /小華例題/ }).click();
  await expect(page.locator('#result')).toContainText('2.0 倍');
  await page.getByRole('button', { name: /靠近光源/ }).click();
  await expect(page.locator('#result')).toContainText('3.1 倍');
  await page.getByRole('button', { name: /靠近牆面/ }).click();
  await expect(page.locator('#result')).toContainText('1.3 倍');
  await page.getByRole('button', { name: /影子在地面/ }).click();
  await expect(page.locator('#result')).not.toContainText('倍');
  await expectNoMajorErrors(errors);
});

test('5-3 與 6-2 已嵌入元素物態動畫', { tag: '@basic' }, async ({ page }, testInfo) => {
  const e53 = await openLocal(page, '/sections/5-3.html', testInfo);
  const f53 = page.locator('#anim-element-states-53');
  await expect(f53).toHaveAttribute('src', /element-states\.html\?el=Ga/);
  await expectNoMajorErrors(e53);
  const e62 = await openLocal(page, '/sections/6-2.html', testInfo);
  const f62 = page.locator('#anim-element-states-62');
  await expect(f62).toHaveAttribute('src', /element-states\.html\?el=Na/);
  await expectNoMajorErrors(e62);
});
