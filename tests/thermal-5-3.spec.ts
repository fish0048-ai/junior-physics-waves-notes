import { expect, test } from '@playwright/test';
import { expectNoMajorErrors, openLocal } from './helpers';

test('5-3 熱模型：質量、熱量與金屬環判定', { tag: '@basic' }, async ({ page }, testInfo) => {
  const errors = await openLocal(page, '/animations/heating-curve.html', testInfo);
  await expect(page.getByRole('heading', { level: 1, name: '加熱不停，溫度為什麼停住？' })).toBeVisible();
  const model = await page.evaluate(() => {
    const M = (window as unknown as { JPWNThermal: {
      budget: (q: number, m: number, t0: number) => {
        ice: number; water: number; steam: number; T: number; massOk: boolean; energyOk: boolean; total: number; absorbed: number;
      };
      ringFit: (ball: number, ring: number) => { ballD: number; holeD: number; pass: boolean };
    } }).JPWNThermal;
    const halfMelt = M.budget(50, 1, -20);
    const halfVapor = M.budget(460, 1, -20);
    const doubleMass = M.budget(100, 2, -20);
    const room = M.ringFit(20, 20);
    const hotBall = M.ringFit(250, 20);
    const cooled = M.ringFit(20, 20);
    const hotRing = M.ringFit(20, 200);
    const together = M.ringFit(120, 120);
    const slow = M.budget(190, 1, -20);
    const fastSameHeat = M.budget(190, 1, -20);
    return {
      halfMelt, halfVapor, doubleMass, room, hotBall, cooled, hotRing, together, slow, fastSameHeat,
      timeSlow: 190 / 10,
      timeFast: 190 / 20,
    };
  });
  expect(model.halfMelt.ice).toBeCloseTo(0.5, 5);
  expect(model.halfMelt.water).toBeCloseTo(0.5, 5);
  expect(model.halfMelt.T).toBeCloseTo(0, 5);
  expect(model.halfMelt.massOk).toBe(true);
  expect(model.halfMelt.energyOk).toBe(true);
  expect(model.halfMelt.absorbed).toBeCloseTo(50, 5);
  expect(model.halfVapor.water).toBeCloseTo(0.5, 5);
  expect(model.halfVapor.steam).toBeCloseTo(0.5, 5);
  expect(model.halfVapor.T).toBeCloseTo(100, 5);
  expect(model.doubleMass.ice + model.doubleMass.water + model.doubleMass.steam).toBeCloseTo(2, 5);
  expect(model.doubleMass.total).toBeCloseTo(1460, 5);
  expect(model.room.pass).toBe(true);
  expect(model.hotBall.pass).toBe(false);
  expect(model.hotBall.ballD).toBeGreaterThan(model.room.ballD);
  expect(model.cooled.pass).toBe(true);
  expect(model.hotRing.holeD).toBeGreaterThan(model.room.holeD);
  expect(model.hotRing.pass).toBe(true);
  expect(model.together.pass).toBe(true);
  expect(model.together.ballD / model.together.holeD).toBeCloseTo(model.room.ballD / model.room.holeD, 6);
  expect(model.slow.absorbed).toBeCloseTo(model.fastSameHeat.absorbed, 5);
  expect(model.timeFast).toBeCloseTo(model.timeSlow / 2, 5);
  await page.locator('#energy').fill('50');
  await expect(page.locator('#ice-mass')).toHaveText('0.500 g');
  await expect(page.locator('#water-mass')).toHaveText('0.500 g');
  await page.locator('#mass').fill('2');
  await expect(page.locator('#energy')).toHaveAttribute('max', '1460');
  await expectNoMajorErrors(errors);
});

test('金屬球環與粒子頁可操作且粒子數不變', { tag: '@basic' }, async ({ page }, testInfo) => {
  const errors = await openLocal(page, '/animations/ball-ring.html', testInfo);
  await expect(page.getByRole('heading', { level: 1, name: '金屬球還穿得過環嗎？' })).toBeVisible();
  await page.getByRole('button', { name: '加熱金屬球' }).click();
  await page.getByRole('button', { name: '加熱金屬球' }).click();
  await page.getByRole('button', { name: '加熱金屬球' }).click();
  await page.getByRole('button', { name: '加熱金屬球' }).click();
  await page.getByRole('button', { name: '加熱金屬球' }).click();
  await page.getByRole('button', { name: '加熱金屬球' }).click();
  await expect(page.locator('#fit')).toContainText('穿不過');
  await page.getByRole('button', { name: '恢復初始' }).click();
  await expect(page.locator('#fit')).toContainText('可穿過');
  await page.getByRole('button', { name: '加熱金屬環' }).click();
  await expect(page.locator('#hole-d')).not.toHaveText('20.050 mm');
  await expectNoMajorErrors(errors);

  const particleErrors = await openLocal(page, '/animations/particle-energy.html', testInfo);
  await expect(page.getByRole('heading', { level: 1, name: '粒子在做什麼？' })).toBeVisible();
  await expect(page.locator('#count')).toHaveText('28');
  await page.getByRole('button', { name: '播放' }).click();
  await expect(page.locator('#status')).toHaveText('播放中');
  await page.getByRole('button', { name: '暫停' }).click();
  await expect(page.locator('#status')).toHaveText('已暫停');
  await page.getByRole('button', { name: '加熱' }).click();
  await expect(page.locator('#count')).toHaveText('28');
  await expect(page.locator('#radius')).toHaveText('相同');
  await page.getByRole('button', { name: '重設' }).click();
  await expect(page.locator('#status')).toHaveText('已重設');
  await expectNoMajorErrors(particleErrors);
});

test('5-3 講義仍保留挖空與三段模擬', { tag: '@basic' }, async ({ page }, testInfo) => {
  const errors = await openLocal(page, '/sections/5-3.html', testInfo);
  await expect(page.locator('#anim-ball-ring')).toBeVisible();
  await expect(page.locator('#anim-heating-curve')).toBeVisible();
  await expect(page.locator('#anim-particles')).toBeVisible();
  await expect(page.locator('#drill input.blank').first()).toBeVisible();
  await expectNoMajorErrors(errors);
});
