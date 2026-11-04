from app.models.lahan_model import db, Petani, Lahan, Tanaman

class PetaniRepository:
    def get_all(self):
        return Petani.query.all()

    def get_by_id(self, petani_id):
        return Petani.query.get(petani_id)

    def create(self, nama, no_hp, alamat=None):
        try:
            petani = Petani(nama=nama, no_hp=no_hp, alamat=alamat)
            db.session.add(petani)
            db.session.commit() 
            return petani
        except Exception as e:
            db.session.rollback()  
            raise e

    def update(self, petani_id, data):
        try:
            petani = self.get_by_id(petani_id)
            if petani:
                for key, value in data.items():
                    if hasattr(petani, key):
                        setattr(petani, key, value)
                db.session.commit()
                return petani
            return None
        except Exception as e:
            db.session.rollback()
            raise e

    def delete(self, petani_id):
        try:
            petani = self.get_by_id(petani_id)
            if petani:
                db.session.delete(petani)
                db.session.commit()
                return True
            return False
        except Exception as e:
            db.session.rollback()
            raise e

class LahanRepository:
    def get_all(self):
        return Lahan.query.all()

    def get_by_id(self, lahan_id):
        return Lahan.query.get(lahan_id)

    def create(self, petani_id, lokasi, luas_m2):
        try:
            lahan = Lahan(petani_id=petani_id, lokasi=lokasi, luas_m2=luas_m2)
            db.session.add(lahan)
            db.session.commit()
            return lahan
        except Exception as e:
            db.session.rollback()
            raise e

    def update(self, lahan_id, data):
        try:
            lahan = self.get_by_id(lahan_id)
            if lahan:
                for key, value in data.items():
                    if hasattr(lahan, key):
                        setattr(lahan, key, value)
                db.session.commit()
                return lahan
            return None
        except Exception as e:
            db.session.rollback()
            raise e

    def delete(self, lahan_id):
        try:
            lahan = self.get_by_id(lahan_id)
            if lahan:
                db.session.delete(lahan)
                db.session.commit()
                return True
            return False
        except Exception as e:
            db.session.rollback()
            raise e


class TanamanRepository:
    def get_all(self):
        return Tanaman.query.all()

    def get_by_id(self, tanaman_id):
        return Tanaman.query.get(tanaman_id)

    def create(self, lahan_id, nama_tanaman, jenis, jumlah_pohon=0):
        try:
            tanaman = Tanaman(
                lahan_id=lahan_id,
                nama_tanaman=nama_tanaman,
                jenis=jenis,
                jumlah_pohon=jumlah_pohon
            )
            db.session.add(tanaman)
            db.session.commit()
            return tanaman
        except Exception as e:
            db.session.rollback()
            raise e

    def update(self, tanaman_id, data):
        try:
            tanaman = self.get_by_id(tanaman_id)
            if tanaman:
                for key, value in data.items():
                    if hasattr(tanaman, key):
                        setattr(tanaman, key, value)
                db.session.commit()
                return tanaman
            return None
        except Exception as e:
            db.session.rollback()
            raise e

    def delete(self, tanaman_id):
        try:
            tanaman = self.get_by_id(tanaman_id)
            if tanaman:
                db.session.delete(tanaman)
                db.session.commit()
                return True
            return False
        except Exception as e:
            db.session.rollback()
            raise e

        