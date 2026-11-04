class PetaniService:
    def __init__(self, repo):
        self.repo = repo

    def fetch_all(self):
        petani_list = self.repo.get_all()
        return [p.to_dict() for p in petani_list], 200

    def get_details(self, petani_id):
        petani = self.repo.get_by_id(petani_id)
        if not petani:
            return {"error": "Data Petani tidak ditemukan"}, 404
        return {"status": "success", "data": petani.to_dict()}, 200

    def add_new_petani(self, data):
        if not data or "nama" not in data or "no_hp" not in data:
            return {"error": "Nama dan Nomor HP wajib diisi"}, 400

        alamat = data.get("alamat", "")
        created = self.repo.create(data["nama"], data["no_hp"], alamat)
        return {"status": "success", "data": created.to_dict()}, 201

    def update_petani(self, petani_id, data):
        if not self.repo.get_by_id(petani_id):
            return {"error": "Data Petani tidak ditemukan"}, 404

        updated = self.repo.update(petani_id, data)
        return {"status": "success", "data": updated.to_dict()}, 200

    def delete_petani(self, petani_id):
        if not self.repo.get_by_id(petani_id):
            return {"error": "Data Petani tidak ditemukan"}, 404

        self.repo.delete(petani_id)
        return {"status": "success", "message": "Data Petani berhasil dihapus"}, 200

class LahanService:
    def __init__(self, repo, petani_repo=None):
        self.repo = repo
        self.petani_repo = petani_repo

    def fetch_all(self):
        lahan_list = self.repo.get_all()
        return [l.to_dict() for l in lahan_list], 200

    def get_details(self, lahan_id):
        lahan = self.repo.get_by_id(lahan_id)
        if not lahan:
            return {"error": "Data Lahan tidak ditemukan"}, 404
        return {"status": "success", "data": lahan.to_dict()}, 200

    def add_new_lahan(self, data):
        if not data or "petani_id" not in data or "lokasi" not in data or "luas_m2" not in data:
            return {"error": "petani_id, lokasi, dan luas_m2 wajib diisi"}, 400

        if data["luas_m2"] <= 0:
            return {"error": "Luas lahan harus lebih besar dari 0"}, 400

        if self.petani_repo and not self.petani_repo.get_by_id(data["petani_id"]):
            return {"error": "Petani dengan ID tersebut tidak ditemukan"}, 404

        created = self.repo.create(data["petani_id"], data["lokasi"], data["luas_m2"])
        return {"status": "success", "data": created.to_dict()}, 201

    def update_lahan(self, lahan_id, data):
        if not self.repo.get_by_id(lahan_id):
            return {"error": "Data Lahan tidak ditemukan"}, 404

        if "luas_m2" in data and data["luas_m2"] <= 0:
            return {"error": "Luas lahan harus lebih besar dari 0"}, 400

        updated = self.repo.update(lahan_id, data)
        return {"status": "success", "data": updated.to_dict()}, 200

    def delete_lahan(self, lahan_id):
        if not self.repo.get_by_id(lahan_id):
            return {"error": "Data Lahan tidak ditemukan"}, 404

        self.repo.delete(lahan_id)
        return {"status": "success", "message": "Data Lahan berhasil dihapus"}, 200


class TanamanService:
    def __init__(self, repo, lahan_repo=None):
        self.repo = repo
        self.lahan_repo = lahan_repo

    def fetch_all(self):
        tanaman_list = self.repo.get_all()
        return [t.to_dict() for t in tanaman_list], 200

    def get_details(self, tanaman_id):
        tanaman = self.repo.get_by_id(tanaman_id)
        if not tanaman:
            return {"error": "Data Tanaman tidak ditemukan"}, 404
        return {"status": "success", "data": tanaman.to_dict()}, 200

    def add_new_tanaman(self, data):
        if not data or "lahan_id" not in data or "nama_tanaman" not in data or "jenis" not in data:
            return {"error": "lahan_id, nama_tanaman, dan jenis wajib diisi"}, 400

        jumlah_pohon = data.get("jumlah_pohon", 0)
        if jumlah_pohon < 0:
            return {"error": "Jumlah pohon tidak boleh negatif"}, 400

        if self.lahan_repo and not self.lahan_repo.get_by_id(data["lahan_id"]):
            return {"error": "Lahan dengan ID tersebut tidak ditemukan"}, 404

        created = self.repo.create(data["lahan_id"], data["nama_tanaman"], data["jenis"], jumlah_pohon)
        return {"status": "success", "data": created.to_dict()}, 201

    def update_tanaman(self, tanaman_id, data):
        if not self.repo.get_by_id(tanaman_id):
            return {"error": "Data Tanaman tidak ditemukan"}, 404

        if "jumlah_pohon" in data and data["jumlah_pohon"] < 0:
            return {"error": "Jumlah pohon tidak boleh negatif"}, 400

        updated = self.repo.update(tanaman_id, data)
        return {"status": "success", "data": updated.to_dict()}, 200

    def delete_tanaman(self, tanaman_id):
        if not self.repo.get_by_id(tanaman_id):
            return {"error": "Data Tanaman tidak ditemukan"}, 404

        self.repo.delete(tanaman_id)
        return {"status": "success", "message": "Data Tanaman berhasil dihapus"}, 200
