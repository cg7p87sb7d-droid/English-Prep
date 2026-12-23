/* ============================================
   ENGLISHPREP — Système de licence
   Clés valides stockées en empreintes SHA-256.
   Pour ajouter des clés : tools/generer-cles.js
   ============================================ */

"use strict";

const LICENSE_KEY_HASHES = [
  "409e4572484dd707506f8a298276e3e5ec8047c61e3c29aa8197b362e10fe36e",
  "797dc48edf1bbb33d25fad7e067a05652b8ed6ebc8108b6f61d389acd9a50929",
  "3d975aa0de6bb4eb98c39e058b061b09335bd0daea25aae14aa3190b06741f78",
  "47f61d2b1a70d036af2c1371c941981c112061abf23e4ad2818d54d21254dfe0",
  "90d9b63837eec8128157c91b87c203718b47a5f079e6531febf50d4186d91631",
  "f087f8084e2aed60f7d2364594c3e4cd0e8e4e20e8f1fee6491cfae1ba7c6dad",
  "ea627e1cea4fd8a3c256139fd9197d9fc90460236aa51ccf1766ef1f41ed4b17",
  "2d5c14903734af5baa75442a6a863c55e16a988ef87bf1dacd5f8c6ef6dcdc60",
  "974f7669af89f8f9cc191e0696b84acc0e8af95c9900dc3ba1163c35d45246e4",
  "ab95928732fe5c3d642a607589f59557660e6b534a91e8a03656d1e0f974fa8a"
];

const License = {
  STORAGE_KEY: "englishprep-license",

  isPremium() {
    try { return localStorage.getItem(this.STORAGE_KEY) === "active"; }
    catch (e) { return false; }
  },

  async checkKey(key) {
    const clean = (key || "").trim().toUpperCase();
    if (!/^PREP-[A-Z0-9]{4}-[A-Z0-9]{4}$/.test(clean)) return false;
    const hash = await this._sha256(clean);
    return LICENSE_KEY_HASHES.includes(hash);
  },

  async activate(key) {
    const ok = await this.checkKey(key);
    if (ok) {
      try { localStorage.setItem(this.STORAGE_KEY, "active"); } catch (e) { /* ignore */ }
    }
    return ok;
  },

  deactivate() {
    try { localStorage.removeItem(this.STORAGE_KEY); } catch (e) { /* ignore */ }
  },

  async _sha256(text) {
    const data = new TextEncoder().encode(text);
    const buf = await crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(buf))
      .map(b => b.toString(16).padStart(2, "0")).join("");
  }
};
