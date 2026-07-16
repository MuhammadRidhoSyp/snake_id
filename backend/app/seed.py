from sqlalchemy.orm import Session
from app.database import SessionLocal, engine, Base
from app.models.admin import Admin
from app.models.ular import Ular
from app.models.ciri import Ciri
from app.models.rule import BasisPengetahuan
from app.core.auth import get_password_hash

# Create tables if not exists
Base.metadata.create_all(bind=engine)


def seed_data():
    db: Session = SessionLocal()

    # 1. Seed Admin
    if not db.query(Admin).filter_by(username="admin").first():
        admin = Admin(
            username="admin",
            password_hash=get_password_hash("admin123"),
            nama_lengkap="Administrator"
        )
        db.add(admin)
        print("Admin seeded successfully")

    # Check if data already exists
    if db.query(Ular).first() is not None:
        print("Data ular sudah ada, lewati proses seeding data ular/ciri/rules.")
        db.close()
        return

    # 2. Seed Ular
    data_ular = [
        {"kode": "U01", "nama_latin": "Acrocordus javanicus", "nama_lokal": "Ular Karung", "suku": "Acrochordidae", "habitat": "Perairan", "berbisa": False},
        {"kode": "U02", "nama_latin": "Homalopsis buccata", "nama_lokal": "Ular Kadut", "suku": "Homalopsidae", "habitat": "Perairan", "berbisa": False},
        {"kode": "U03", "nama_latin": "Bungarus fasciatus", "nama_lokal": "Ular Welang", "suku": "Elapidae", "habitat": "Darat", "berbisa": True},
        {"kode": "U04", "nama_latin": "Hypsirhina plumbea", "nama_lokal": "Ular Air Kelabu", "suku": "Homalopsidae", "habitat": "Perairan", "berbisa": False},
        {"kode": "U05", "nama_latin": "Hypsirhina enhydris", "nama_lokal": "Ular Air Belang", "suku": "Homalopsidae", "habitat": "Perairan", "berbisa": False},
        {"kode": "U06", "nama_latin": "Naja tripudians", "nama_lokal": "Kobra India", "suku": "Elapidae", "habitat": "Darat", "berbisa": True},
        {"kode": "U07", "nama_latin": "Zamenis korros", "nama_lokal": "Ular Jali", "suku": "Colubridae", "habitat": "Darat", "berbisa": False},
        {"kode": "U08", "nama_latin": "Cylindrophis ruffus", "nama_lokal": "Ular Kepala Dua", "suku": "Cylindrophiidae", "habitat": "Darat", "berbisa": False},
        {"kode": "U09", "nama_latin": "Xenopeltis unicolor", "nama_lokal": "Ular Pelangi", "suku": "Xenopeltidae", "habitat": "Darat", "berbisa": False},
        {"kode": "U10", "nama_latin": "Dendrophis pictus", "nama_lokal": "Ular Tambang", "suku": "Colubridae", "habitat": "Pohon", "berbisa": False},
        {"kode": "U11", "nama_latin": "Tropidonotus vittatus", "nama_lokal": "Ular Picung", "suku": "Colubridae", "habitat": "Darat", "berbisa": False}
    ]

    for u in data_ular:
        db.add(Ular(**u))

    db.commit()
    print("11 Ular seeded successfully")

    # 3. Seed Ciri Morfologi
    data_ciri = [
        # Kategori: Bentuk Tubuh & Sisik
        {"kode": "C01", "nama": "Tubuhnya pipih", "kategori": "Bentuk Tubuh & Sisik"},
        {"kode": "C02", "nama": "Tubuh silindris", "kategori": "Bentuk Tubuh & Sisik"},
        {"kode": "C03", "nama": "Sisik berduri", "kategori": "Bentuk Tubuh & Sisik"},
        {"kode": "C04", "nama": "Sisik berlunas", "kategori": "Bentuk Tubuh & Sisik"},

        # Kategori: Kepala & Mata
        {"kode": "C05", "nama": "Frontal terpecah menjadi sisik kecil", "kategori": "Kepala & Mata"},
        {"kode": "C06", "nama": "Frontal tunggal berupa sisik besar", "kategori": "Kepala & Mata"},
        {"kode": "C07", "nama": "Internasal besentuhan dengan preokular", "kategori": "Kepala & Mata"},
        {"kode": "C08", "nama": "Internasal bersentuhan dengan frontal", "kategori": "Kepala & Mata"},
        {"kode": "C09", "nama": "Lubang hidung tunggal", "kategori": "Kepala & Mata"},
        {"kode": "C10", "nama": "Lubang hidung sepasang", "kategori": "Kepala & Mata"},
        {"kode": "C11", "nama": "Oksipital besar berbentuk belah ketupat", "kategori": "Kepala & Mata"},
        {"kode": "C12", "nama": "Oksipital kecil berbentuk persegi panjang", "kategori": "Kepala & Mata"},
        {"kode": "C13", "nama": "Labial kelima dan keenam masuk ke mata", "kategori": "Kepala & Mata"},
        {"kode": "C14", "nama": "Labial keempat sampai keenam masuk ke mata", "kategori": "Kepala & Mata"},

        # Kategori: Dorsal & Ekor
        {"kode": "C15", "nama": "Dorsal berbentuk menyudut", "kategori": "Dorsal & Ekor"},
        {"kode": "C16", "nama": "Dorsal berbentuk mendatar", "kategori": "Dorsal & Ekor"},
        {"kode": "C17", "nama": "Ekor bertipe pendek", "kategori": "Dorsal & Ekor"},
        {"kode": "C18", "nama": "Ekor bertipe panjang", "kategori": "Dorsal & Ekor"},
        {"kode": "C19", "nama": "Perisai dagu posterior pendek", "kategori": "Dorsal & Ekor"},
        {"kode": "C20", "nama": "Perisai dagu posterior panjang", "kategori": "Dorsal & Ekor"}
    ]

    for c in data_ciri:
        db.add(Ciri(**c))

    db.commit()
    print("20 Ciri seeded successfully")

    # 4. Seed Basis Pengetahuan (Rule CF)
    data_rules = [
        {"ular_kode": "U01", "ciri_kode": "C01", "cf_pakar": 0.8},
        {"ular_kode": "U01", "ciri_kode": "C03", "cf_pakar": 0.9},

        {"ular_kode": "U02", "ciri_kode": "C01", "cf_pakar": 0.6},
        {"ular_kode": "U02", "ciri_kode": "C04", "cf_pakar": 0.8},
        {"ular_kode": "U02", "ciri_kode": "C05", "cf_pakar": 0.9},

        {"ular_kode": "U03", "ciri_kode": "C01", "cf_pakar": 0.7},
        {"ular_kode": "U03", "ciri_kode": "C04", "cf_pakar": 0.7},
        {"ular_kode": "U03", "ciri_kode": "C06", "cf_pakar": 0.8},
        {"ular_kode": "U03", "ciri_kode": "C15", "cf_pakar": 0.8},
        {"ular_kode": "U03", "ciri_kode": "C17", "cf_pakar": 0.9},

        {"ular_kode": "U04", "ciri_kode": "C01", "cf_pakar": 0.6},
        {"ular_kode": "U04", "ciri_kode": "C04", "cf_pakar": 0.7},
        {"ular_kode": "U04", "ciri_kode": "C06", "cf_pakar": 0.8},
        {"ular_kode": "U04", "ciri_kode": "C16", "cf_pakar": 0.8},
        {"ular_kode": "U04", "ciri_kode": "C19", "cf_pakar": 0.9},

        {"ular_kode": "U05", "ciri_kode": "C01", "cf_pakar": 0.6},
        {"ular_kode": "U05", "ciri_kode": "C04", "cf_pakar": 0.7},
        {"ular_kode": "U05", "ciri_kode": "C06", "cf_pakar": 0.8},
        {"ular_kode": "U05", "ciri_kode": "C16", "cf_pakar": 0.8},
        {"ular_kode": "U05", "ciri_kode": "C20", "cf_pakar": 0.9},

        {"ular_kode": "U06", "ciri_kode": "C02", "cf_pakar": 0.8},
        {"ular_kode": "U06", "ciri_kode": "C07", "cf_pakar": 0.9},

        {"ular_kode": "U07", "ciri_kode": "C02", "cf_pakar": 0.7},
        {"ular_kode": "U07", "ciri_kode": "C08", "cf_pakar": 0.9},

        {"ular_kode": "U08", "ciri_kode": "C02", "cf_pakar": 0.8},
        {"ular_kode": "U08", "ciri_kode": "C09", "cf_pakar": 0.9},

        {"ular_kode": "U09", "ciri_kode": "C02", "cf_pakar": 0.6},
        {"ular_kode": "U09", "ciri_kode": "C10", "cf_pakar": 0.7},
        {"ular_kode": "U09", "ciri_kode": "C11", "cf_pakar": 0.9},

        {"ular_kode": "U10", "ciri_kode": "C02", "cf_pakar": 0.6},
        {"ular_kode": "U10", "ciri_kode": "C10", "cf_pakar": 0.7},
        {"ular_kode": "U10", "ciri_kode": "C12", "cf_pakar": 0.8},
        {"ular_kode": "U10", "ciri_kode": "C13", "cf_pakar": 0.9},

        {"ular_kode": "U11", "ciri_kode": "C02", "cf_pakar": 0.6},
        {"ular_kode": "U11", "ciri_kode": "C10", "cf_pakar": 0.7},
        {"ular_kode": "U11", "ciri_kode": "C12", "cf_pakar": 0.8},
        {"ular_kode": "U11", "ciri_kode": "C14", "cf_pakar": 0.9},
    ]

    for r in data_rules:
        db.add(BasisPengetahuan(**r))

    db.commit()
    print("Basis Pengetahuan seeded successfully")
    db.close()


if __name__ == "__main__":
    print("Mulai seeding...")
    seed_data()
    print("Selesai seeding.")
