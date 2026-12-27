import { describe, expect, it } from "vitest";
import { assertNotFuture, assertValidBirthDate, assertValidPhone } from "./clinicalValidation";

const today = "2026-12-27";

describe("clinicalValidation", () => {
  it("recusa nascimento no futuro ou com mais de 120 anos", () => {
    expect(() => assertValidBirthDate("2030-01-01", today)).toThrow("futuro");
    expect(() => assertValidBirthDate("1800-01-01", today)).toThrow("120");
    expect(() => assertValidBirthDate("2006-05-10", today)).not.toThrow();
    expect(() => assertValidBirthDate("", today)).not.toThrow();
  });

  it("recusa telefone com letras", () => {
    expect(() => assertValidPhone("abcdef")).toThrow("telefone");
    expect(() => assertValidPhone("(75) 99126-8688")).not.toThrow();
    expect(() => assertValidPhone("")).not.toThrow();
  });

  it("recusa data posterior a hoje", () => {
    expect(() => assertNotFuture("2030-05-05", "futura", today)).toThrow("futura");
    expect(() => assertNotFuture(today, "futura", today)).not.toThrow();
  });
});
