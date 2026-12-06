export async function loadFreeEbook(): Promise<Uint8Array> {
  const { default: encoded } = await import("./ebook-natal.generated.ts");
  const binary = atob(encoded);
  const bytes = new Uint8Array(binary.length);
  for (let index = 0; index < binary.length; index++) bytes[index] = binary.charCodeAt(index);
  return bytes;
}
