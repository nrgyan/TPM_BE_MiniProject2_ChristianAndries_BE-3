const { gagal } = require("../utils/response");

const cekId = (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id) || id < 1) {
    return gagal(res, 400, "ID harus berupa angka");
  }
  next();
};

const validasiJenis = (req, res, next) => {
  const { nama } = req.body || {};
  if (!nama || String(nama).trim() === "") {
    return gagal(res, 400, "Nama jenis harus diisi");
  }
  next();
};

const validasiTanaman = (req, res, next) => {
  const { nama, jumlah, jenisId } = req.body || {};
  if (!nama || String(nama).trim() === "") {
    return gagal(res, 400, "Nama tanaman harus diisi");
  }
  if (!jenisId || !Number.isInteger(Number(jenisId))) {
    return gagal(res, 400, "Jenis tanaman harus dipilih");
  }
  if (!Number.isInteger(Number(jumlah)) || Number(jumlah) < 1) {
    return gagal(res, 400, "Jumlah pot minimal 1");
  }
  if (Number(jumlah) > 20) {
    return gagal(res, 400, "Jumlah pot maksimal 20");
  }
  next();
};

module.exports = { cekId, validasiJenis, validasiTanaman };
