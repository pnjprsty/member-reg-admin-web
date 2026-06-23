# Admin Web

Nuxt 3 app buat kelola anggota. Simpan data ke MongoDB kalau tersedia, fallback ke localStorage kalau tidak konek.

## Fitur
- Login admin
- Tambah, lihat, hapus anggota
- Confirm hapus
- Date picker untuk tgl lahir
- Auto fallback storage

## Jalanin
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
npm run preview
```

## Env
- `MONGO_URI`
- `MONGO_DB`
- `ADMIN_USER`
- `ADMIN_PASS`
