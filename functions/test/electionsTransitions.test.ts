import {describe, expect, it} from "vitest";
import {isDue, takeoverDate} from "../src/elections/transitions";

// 00:00 em São Paulo (UTC-3) é 03:00 UTC.
const dec28 = (year: number) => new Date(Date.UTC(year, 11, 28, 3, 0));
const jan1 = (year: number) => new Date(Date.UTC(year, 0, 1, 3, 0));

describe("takeoverDate", () => {
  it("a diretoria assume no 28/12 do ano da eleição", () => {
    expect(takeoverDate(new Date("2026-10-27T15:00:00Z"))).toEqual(dec28(2026));
    expect(takeoverDate(new Date("2026-12-30T12:00:00Z"))).toEqual(dec28(2026));
  });

  it("usa o ano de São Paulo: 23h de 31/12 em SP ainda é o ano que termina", () => {
    // 31/12/2026 23:30 em SP = 01/01/2027 02:30 UTC.
    expect(takeoverDate(new Date("2027-01-01T02:30:00Z"))).toEqual(dec28(2026));
  });

  it("depois da virada em SP, a posse é no 28/12 do novo ano", () => {
    expect(takeoverDate(new Date("2027-01-01T03:00:00Z"))).toEqual(dec28(2027));
  });
});

describe("isDue", () => {
  it("vence à 0h de 28/12 em SP, não antes", () => {
    expect(isDue(dec28(2026), new Date("2026-12-24T02:59:59Z"))).toBe(false);
    expect(isDue(dec28(2026), new Date("2026-12-28T15:00:00Z"))).toBe(true);
  });

  it("registro antigo, com vigência em 01/01, já é aplicado em 28/12", () => {
    expect(isDue(jan1(2027), new Date("2026-12-28T02:59:59Z"))).toBe(false);
    expect(isDue(jan1(2027), new Date("2026-12-28T15:00:00Z"))).toBe(true);
  });
});
