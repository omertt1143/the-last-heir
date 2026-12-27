/* OYUNLA BAĞ: bütün sayılar ana oyundan (js/oyun_99_kusatma3b.js, parent.__k3b) canlı okunur; burada kural ya da kopya değer yoktur. */
export const P = parent.__k3b;
export const ORDU = {
  get A() { return P.ordu(); }, get okcu() { return Math.min(.6, P.oran().okcu || 0); }, get biz() { return P.biz(); }, get erzak() { return P.erzak(); }, get muh() { return P.muh(); }, get zeka() { return P.zeka(); },
  get yay() { return P.yay; }, get ok() { return P.okVar(); }, get moral() { return P.S.asker.moral; }, get kaleMoral() { return P.K.moral; } };
/* P.S.kusatma'nın bu sayfaya görünen hâli */
export const KR = { get K() { return P.K; }, get motor() { return P.motor(); }, AD: P.AD };
/* 3B kalenin durumu ile oyundaki durum aynı nesnedir */
export function bagla(durum) {
  const Z = (k, get, set) => Object.defineProperty(durum, k, { get, set, configurable: true, enumerable: true });
  Z('garnizon', () => P.K.garnizon, v => { P.K.garnizon = Math.max(0, Math.round(v)); }); Z('ilk', () => P.K.ilk || 1, () => { });
  Z('duvar', () => P.C.duvar, v => { P.C.duvar = v; }); Z('kapi', () => P.C.kapi, v => { P.C.kapi = v; }); Z('okcu', () => P.C.okcu, v => { P.C.okcu = v; }); durum.bc = P.bcSur;
}
/* savunmada ve kuşatma yokken kalenin kendi durumu kullanılır */
export function coz(durum) { for (const [k, v] of Object.entries({ garnizon: 250, ilk: 250, duvar: [100, 100, 100, 100], kapi: 100, okcu: Array(10).fill(true) })) Object.defineProperty(durum, k, { value: v, writable: true, configurable: true, enumerable: true }); durum.bc = null; }
