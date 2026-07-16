from sqlalchemy.orm import Session
from app.models.rule import BasisPengetahuan
from app.models.ular import Ular


def calculate_cf(db: Session, gejala_input: list):
    """
    gejala_input: [{"ciri_kode": "C01", "cf_user": 0.8}, ...]
    """

    #IF
    # Kumpulkan semua relasi rule yang terkait dengan gejala yang diinput user
    ciri_kodes = [g.ciri_kode for g in gejala_input]
    rules = db.query(BasisPengetahuan).filter(
        BasisPengetahuan.ciri_kode.in_(ciri_kodes),
        BasisPengetahuan.is_active == True
    ).all()

    # Map cf_user by ciri_kode
    cf_user_map = {g.ciri_kode: g.cf_user for g in gejala_input}

    # Kelompokkan rule berdasarkan ular
    # struktur: {ular_kode: [{"ciri_kode": ..., "cf_pakar": ..., "cf_user": ..., "cf_gejala": ...}]}
    ular_calc = {}

    #THEN
    for r in rules:
        if r.ular_kode not in ular_calc:
            ular_calc[r.ular_kode] = []

        cf_u = cf_user_map.get(r.ciri_kode, 0)
        cf_gejala = r.cf_pakar * cf_u

        ular_calc[r.ular_kode].append({
            "ciri_kode": r.ciri_kode,
            "cf_pakar": r.cf_pakar,
            "cf_user": cf_u,
            "cf_gejala": cf_gejala
        })

    hasil_akhir = []

    all_ular = db.query(Ular).filter(Ular.is_active == True).all()
    ular_map = {u.kode: u for u in all_ular}

    # Lakukan perhitungan kombinasi paralel untuk setiap ular
    for ular_kode, ular_obj in ular_map.items():
        perhitungan = ular_calc.get(ular_kode, [])
        
        if len(perhitungan) == 0:
            cf_combine = 0
        else:
            cf_combine = perhitungan[0]["cf_gejala"]
            for i in range(1, len(perhitungan)):
                cf_old = cf_combine
                cf_new = perhitungan[i]["cf_gejala"]

                if cf_old > 0 and cf_new > 0:
                    cf_combine = cf_old + cf_new * (1 - cf_old)
                elif cf_old < 0 and cf_new < 0:
                    cf_combine = cf_old + cf_new * (1 + cf_old)
                else:
                    cf_combine = (cf_old + cf_new) / (1 - min(abs(cf_old), abs(cf_new)))

        # Jika cf_combine negatif (karena CF User negatif/tidak yakin), 
        # kita bisa membiarkannya negatif atau membatasinya ke 0.
        # Kita set persentase minimal 0% agar masuk akal sebagai "kemungkinan"
        persentase = max(0.0, round(cf_combine * 100, 2))

        hasil_akhir.append({
            "ular_kode": ular_kode,
            "ular_nama_latin": ular_obj.nama_latin,
            "ular_nama_lokal": ular_obj.nama_lokal,
            "ular_kategori": ular_obj.suku,
            "persentase": persentase,
            "detail_perhitungan": perhitungan
        })

    # Sort descending based on persentase
    hasil_akhir.sort(key=lambda x: x["persentase"], reverse=True)

    return hasil_akhir
