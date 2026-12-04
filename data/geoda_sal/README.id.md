columbus
========

[English](README.md)

Data kejahatan lingkungan Columbus 1980
---------------------------------------

Berkas di folder ini:

* columbus.shp: shapefile poligon (n = 49).
* columbus.shx: indeks shapefile.
* columbus.dbf: tabel atribut (k = 20 variabel).
* columbus.gal: Queen contiguity dalam format GAL (49 wilayah, 236 link berarah).
* columbus.html: halaman metadata SAL asli (definisi variabel dan sumber).
* data_dictionary.csv: kamus data untuk ke-20 variabel, shapefile, dan berkas GAL, dalam bahasa Inggris dan Indonesia (tipe, rentang nilai, satuan, deskripsi, dan tempat setiap variabel dipakai dalam analisis).

Tidak ada berkas `.prj`: koordinatnya terproyeksi tetapi dalam satuan peta arbitrer, tanpa sistem
referensi koordinat.

Analisis hanya membaca `columbus.shp` (beserta `.shx` dan `.dbf`) dan `columbus.gal`
(`analysis/core.Rmd`); `analysis/lisa_context.R` membaca `columbus.dbf` untuk kolom inti/pinggiran dan jarak ke CBD.
Kumpulan contoh GeoDa/SAL juga mendistribusikan `columbus.json` (bentuk dan atribut yang sama dalam JSON).
Berkas itu tidak disertakan di sini karena analisis tidak memakainya.

Asal: berkas contoh Columbus dari GeoDa/SAL, diambil sebagai data saja dari paket `libpysal` di PyPI.
Metadata identik dengan <https://geodacenter.github.io/data-and-lab/columbus/>.
`analysis/core.Rmd` memeriksa bahwa berkas ini sama dengan `spData::columbus.shp` dan tabel ketik-ulang Anselin
(`spData::columbus`): ke-20 atribut dan seluruh verteks identik.

Anselin, Luc (1988). Spatial Econometrics. Boston, Kluwer Academic, Table 12.1, hlm. 189.
