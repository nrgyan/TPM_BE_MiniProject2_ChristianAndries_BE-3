const prisma = require("../src/utils/prismaClient");

const main = async () => {
  await prisma.tanaman.deleteMany();
  await prisma.jenis.deleteMany();

  const indoor = await prisma.jenis.create({ data: { nama: "Indoor" } });
  const outdoor = await prisma.jenis.create({ data: { nama: "Outdoor" } });
  const kaktus = await prisma.jenis.create({ data: { nama: "Kaktus" } });
  const herbal = await prisma.jenis.create({ data: { nama: "Herbal" } });

  await prisma.tanaman.createMany({
    data: [
      { nama: "Monstera", jumlah: 1, jenisId: indoor.id },
      { nama: "Sirih Gading", jumlah: 3, jenisId: indoor.id },
      { nama: "Lidah Mertua", jumlah: 2, jenisId: indoor.id },
      { nama: "Peace Lily", jumlah: 1, jenisId: indoor.id },
      { nama: "Anthurium", jumlah: 2, jenisId: indoor.id },
      { nama: "Calathea", jumlah: 1, jenisId: indoor.id },
      { nama: "Bougenville", jumlah: 2, jenisId: outdoor.id },
      { nama: "Melati", jumlah: 1, jenisId: outdoor.id },
      { nama: "Kamboja Jepang", jumlah: 1, jenisId: outdoor.id },
      { nama: "Bunga Telang", jumlah: 2, jenisId: outdoor.id },
      { nama: "Lidah Buaya", jumlah: 2, jenisId: kaktus.id },
      { nama: "Kaktus Bintang", jumlah: 3, jenisId: kaktus.id },
      { nama: "Kaktus Koboi", jumlah: 1, jenisId: kaktus.id },
      { nama: "Kaktus Mini", jumlah: 4, jenisId: kaktus.id },
      { nama: "Kaktus Bulan", jumlah: 1, jenisId: kaktus.id },
      { nama: "Kemangi", jumlah: 2, jenisId: herbal.id },
      { nama: "Daun Mint", jumlah: 3, jenisId: herbal.id },
      { nama: "Serai", jumlah: 2, jenisId: herbal.id },
      { nama: "Rosemary", jumlah: 1, jenisId: herbal.id },
      { nama: "Cabai Rawit", jumlah: 2, jenisId: herbal.id },
    ],
  });

  console.log("Seeder selesai, 4 jenis dan 20 tanaman sudah masuk");
};

main()
  .catch((err) => {
    console.log(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
