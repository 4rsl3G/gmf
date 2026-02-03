export function rupiah(n: number) {
  return `Rp ${Number(n || 0).toLocaleString("id-ID")}`;
}

export function fmtDate(d: string | number | Date) {
  const dt = new Date(d);
  return dt.toLocaleString("id-ID");
}