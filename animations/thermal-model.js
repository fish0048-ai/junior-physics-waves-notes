/**
 * 5-3 共用熱模型（國中近似）。
 * 純物質、1 atm、均勻加熱、接近相平衡；忽略散熱與沸騰前蒸發。
 * 不追蹤水蒸氣再升溫。
 */
(function (global) {
  "use strict";

  var ICE_C = 0.5;
  var WATER_C = 1;
  var LF = 80;
  var LV = 540;
  var MELT = 0;
  var BOIL = 100;
  var ALPHA_STEEL = 12e-6;
  var T_REF = 20;
  var BALL_D0 = 20;
  var HOLE_D0 = 20.05;

  function clampMass(mass) {
    var m = Number(mass);
    if (!isFinite(m) || m <= 0) return 1;
    return m;
  }

  function budget(Q, mass, t0) {
    var m = clampMass(mass);
    var start = Number(t0);
    if (!isFinite(start)) start = -20;
    if (start > MELT) start = MELT;
    var qIn = Math.max(0, Number(Q) || 0);
    var caps = {
      iceWarm: Math.max(0, m * ICE_C * (MELT - start)),
      melt: m * LF,
      waterWarm: m * WATER_C * (BOIL - MELT),
      vapor: m * LV
    };
    var used = { iceWarm: 0, melt: 0, waterWarm: 0, vapor: 0 };
    var left = qIn;
    ["iceWarm", "melt", "waterWarm", "vapor"].forEach(function (key) {
      var take = Math.min(left, caps[key]);
      used[key] = take;
      left -= take;
    });
    var melted = used.melt / LF;
    var vaporized = used.vapor / LV;
    var ice;
    var water;
    var steam;
    var T;
    if (used.iceWarm < caps.iceWarm - 1e-9) {
      ice = m;
      water = 0;
      steam = 0;
      T = start + used.iceWarm / (m * ICE_C);
    } else if (used.melt < caps.melt - 1e-9) {
      ice = m - melted;
      water = melted;
      steam = 0;
      T = MELT;
    } else if (used.waterWarm < caps.waterWarm - 1e-9) {
      ice = 0;
      water = m;
      steam = 0;
      T = MELT + used.waterWarm / (m * WATER_C);
    } else {
      ice = 0;
      water = m - vaporized;
      steam = vaporized;
      T = BOIL;
    }
    var absorbed = used.iceWarm + used.melt + used.waterWarm + used.vapor;
    var total = caps.iceWarm + caps.melt + caps.waterWarm + caps.vapor;
    var label = "固態冰";
    if (absorbed < 1e-9) label = "固態冰";
    else if (steam > 1e-9 && water > 1e-9) label = "水與水蒸氣共存：汽化";
    else if (steam >= m - 1e-6) label = "全部成為水蒸氣";
    else if (used.waterWarm > 1e-9 && used.vapor < 1e-9) label = "液態水升溫";
    else if (used.melt > 1e-9 && ice > 1e-9) label = "冰與水共存：熔化";
    else if (ice <= 1e-9 && used.waterWarm < 1e-9 && steam < 1e-9) label = "冰剛完全熔化";
    else if (used.iceWarm > 1e-9 || start < MELT) label = "冰升溫";
    return {
      T: T,
      ice: ice,
      water: water,
      steam: steam,
      used: used,
      absorbed: absorbed,
      leftover: left,
      total: total,
      caps: caps,
      mass: m,
      t0: start,
      label: label,
      massOk: Math.abs(ice + water + steam - m) < 1e-6,
      energyOk: Math.abs(absorbed - (qIn - left)) < 1e-6
    };
  }

  function expand(length0, temp, alpha, tRef) {
    return length0 * (1 + alpha * (temp - tRef));
  }

  function ringFit(ballT, ringT) {
    var db = expand(BALL_D0, ballT, ALPHA_STEEL, T_REF);
    var dh = expand(HOLE_D0, ringT, ALPHA_STEEL, T_REF);
    var outer0 = 28;
    var outer = expand(outer0, ringT, ALPHA_STEEL, T_REF);
    return {
      ballD: db,
      holeD: dh,
      outerD: outer,
      pass: db < dh - 1e-9,
      alpha: ALPHA_STEEL,
      tRef: T_REF
    };
  }

  global.JPWNThermal = {
    ICE_C: ICE_C,
    WATER_C: WATER_C,
    LF: LF,
    LV: LV,
    ALPHA_STEEL: ALPHA_STEEL,
    T_REF: T_REF,
    BALL_D0: BALL_D0,
    HOLE_D0: HOLE_D0,
    budget: budget,
    expand: expand,
    ringFit: ringFit
  };
})(typeof window !== "undefined" ? window : globalThis);
