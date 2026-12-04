# Location context for the High-High LISA clusters (FDR 5%) across the 32 weights matrices.
# Run from the project root after rendering the report: Rscript analysis/lisa_context.R
d <- foreign::read.dbf("data/geoda_sal/columbus.dbf")
l <- read.csv("output/csv/19_lisa_semua_spesifikasi.csv")
hh <- table(factor(l$POLYID[l$class_fdr == "HH"], levels = d$POLYID))
out <- data.frame(POLYID = d$POLYID, CRIME = round(d$CRIME, 3), CP = d$CP, DISCBD = d$DISCBD,
                  n_HH_FDR = as.integer(hh), n_matrices = length(unique(l$spec_id)))
out <- out[order(-out$n_HH_FDR, out$POLYID), ]
write.csv(out, "output/csv/27_konteks_wilayah_hh.csv", row.names = FALSE)
m <- tapply(d$CRIME, d$CP, mean)
cat(sprintf("Mean CRIME: core (CP = 1) %.1f, periphery (CP = 0) %.1f; median DISCBD %.2f\n",
            m["1"], m["0"], median(d$DISCBD)))
