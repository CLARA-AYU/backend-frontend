from flask_sqlalchemy import SQLAlchemy

db = SQLAlchemy()

class Petani(db.Model):
    __tablename__ = 'petani'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    nama = db.Column(db.String(100), nullable=False)
    no_hp = db.Column(db.String(20), nullable=False)
    alamat = db.Column(db.String(255), nullable=True)

    lahan_list = db.relationship('Lahan', backref='petani', cascade='all, delete-orphan', lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "nama": self.nama,
            "no_hp": self.no_hp,
            "alamat": self.alamat
        }

class Lahan(db.Model):
    __tablename__ = 'lahan'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    petani_id = db.Column(db.Integer, db.ForeignKey('petani.id'), nullable=False)
    lokasi = db.Column(db.String(150), nullable=False)
    luas_m2 = db.Column(db.Float, nullable=False)

    tanaman_list = db.relationship('Tanaman', backref='lahan', cascade='all, delete-orphan', lazy=True)

    def to_dict(self):
        return {
            "id": self.id,
            "petani_id": self.petani_id,
            "lokasi": self.lokasi,
            "luas_m2": self.luas_m2
        }


class Tanaman(db.Model):
    __tablename__ = 'tanaman'

    id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    lahan_id = db.Column(db.Integer, db.ForeignKey('lahan.id'), nullable=False)
    nama_tanaman = db.Column(db.String(100), nullable=False)
    jenis = db.Column(db.String(50), nullable=False)
    jumlah_pohon = db.Column(db.Integer, default=0, nullable=False)

    def to_dict(self):
        return {
            "id": self.id,
            "lahan_id": self.lahan_id,
            "nama_tanaman": self.nama_tanaman,
            "jenis": self.jenis,
            "jumlah_pohon": self.jumlah_pohon
        }

    