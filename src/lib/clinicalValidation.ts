/** Limites para recusar dados impossíveis antes de gravar. */

export function localToday(now: Date = new Date()): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
}

export function assertValidBirthDate(
  birthDate: string | null | undefined,
  today = localToday(),
): void {
  if (!birthDate) return;
  if (birthDate > today) throw new Error("A data de nascimento não pode estar no futuro.");
  const oldest = `${Number(today.slice(0, 4)) - 120}${today.slice(4)}`;
  if (birthDate < oldest)
    throw new Error("Confira a data de nascimento: a idade passa de 120 anos.");
}

export function assertValidPhone(phone: string | null | undefined): void {
  if (!phone?.trim()) return;
  if (!/^[\d\s()+./-]+$/.test(phone.trim()) || !/\d/.test(phone)) {
    throw new Error("Informe um telefone válido, sem letras.");
  }
}

export function assertNotFuture(date: string, message: string, today = localToday()): void {
  if (date > today) throw new Error(message);
}
