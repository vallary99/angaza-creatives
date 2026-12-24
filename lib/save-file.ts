/** Hands a generated file to the visitor. */
export async function saveFile(filename: string, data: Blob) {
  const url = URL.createObjectURL(data);
  const a = Object.assign(document.createElement("a"), { href: url, download: filename });
  document.body.append(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}
export const canPrint = true;
