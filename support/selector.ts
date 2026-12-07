// Menyisipkan teks ke dalam string selector dengan aman (nama produk bisa memuat tanda kutip).

// UiSelector: string Java, jadi backslash dan tanda kutip ganda di-escape.
export function uiString(value: string): string {
  return `"${value.replace(/\\/g, '\\\\').replace(/"/g, '\\"')}"`;
}

// XPath 1.0 tidak punya escape; pakai concat() kalau teks memuat kedua jenis tanda kutip.
export function xpathString(value: string): string {
  if (!value.includes('"')) return `"${value}"`;
  if (!value.includes("'")) return `'${value}'`;
  return `concat(${value
    .split('"')
    .map((part) => `"${part}"`)
    .join(`, '"', `)})`;
}
