from flask import Blueprint, request
from app.repositories.lahan_repo import PetaniRepository, LahanRepository, TanamanRepository
from app.services.lahan_service import PetaniService, LahanService, TanamanService
from app.utils.response_helper import success_response, error_response

lahan_bp = Blueprint('lahan_bp', __name__, url_prefix='/api/v1')

petani_repo = PetaniRepository()
lahan_repo = LahanRepository()
tanaman_repo = TanamanRepository()

petani_service = PetaniService(petani_repo)
lahan_service = LahanService(lahan_repo, petani_repo)
tanaman_service = TanamanService(tanaman_repo, lahan_repo)

@lahan_bp.route('/petani', methods=['GET'])
def get_all_petani():
    data, code = petani_service.fetch_all()
    return success_response(data=data, status_code=code)

@lahan_bp.route('/petani/<int:id>', methods=['GET'])
def get_petani_by_id(id):
    res, code = petani_service.get_details(id)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(data=res["data"], status_code=code)

@lahan_bp.route('/petani', methods=['POST'])
def create_petani():
    req_data = request.get_json()
    res, code = petani_service.add_new_petani(req_data)
    if code != 201:
        return error_response(res["error"], code)
    return success_response(data=res["data"], message="Data Petani berhasil ditambahkan", status_code=code)

@lahan_bp.route('/petani/<int:id>', methods=['PUT'])
def update_petani(id):
    req_data = request.get_json()
    res, code = petani_service.update_petani(id, req_data)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(data=res["data"], message="Data Petani berhasil diperbarui", status_code=code)

@lahan_bp.route('/petani/<int:id>', methods=['DELETE'])
def delete_petani(id):
    res, code = petani_service.delete_petani(id)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(message=res["message"], status_code=code)

@lahan_bp.route('/lahan', methods=['GET'])
def get_all_lahan():
    data, code = lahan_service.fetch_all()
    return success_response(data=data, status_code=code)

@lahan_bp.route('/lahan/<int:id>', methods=['GET'])
def get_lahan_by_id(id):
    res, code = lahan_service.get_details(id)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(data=res["data"], status_code=code)

@lahan_bp.route('/lahan', methods=['POST'])
def create_lahan():
    req_data = request.get_json()
    res, code = lahan_service.add_new_lahan(req_data)
    if code != 201:
        return error_response(res["error"], code)
    return success_response(data=res["data"], message="Data Lahan berhasil ditambahkan", status_code=code)

@lahan_bp.route('/lahan/<int:id>', methods=['PUT'])
def update_lahan(id):
    req_data = request.get_json()
    res, code = lahan_service.update_lahan(id, req_data)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(data=res["data"], message="Data Lahan berhasil diperbarui", status_code=code)

@lahan_bp.route('/lahan/<int:id>', methods=['DELETE'])
def delete_lahan(id):
    res, code = lahan_service.delete_lahan(id)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(message=res["message"], status_code=code)

@lahan_bp.route('/tanaman', methods=['GET'])
def get_all_tanaman():
    data, code = tanaman_service.fetch_all()
    return success_response(data=data, status_code=code)

@lahan_bp.route('/tanaman/<int:id>', methods=['GET'])
def get_tanaman_by_id(id):
    res, code = tanaman_service.get_details(id)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(data=res["data"], status_code=code)

@lahan_bp.route('/tanaman', methods=['POST'])
def create_tanaman():
    req_data = request.get_json()
    res, code = tanaman_service.add_new_tanaman(req_data)
    if code != 201:
        return error_response(res["error"], code)
    return success_response(data=res["data"], message="Data Tanaman berhasil ditambahkan", status_code=code)

@lahan_bp.route('/tanaman/<int:id>', methods=['PUT'])
def update_tanaman(id):
    req_data = request.get_json()
    res, code = tanaman_service.update_tanaman(id, req_data)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(data=res["data"], message="Data Tanaman berhasil diperbarui", status_code=code)

@lahan_bp.route('/tanaman/<int:id>', methods=['DELETE'])
def delete_tanaman(id):
    res, code = tanaman_service.delete_tanaman(id)
    if code != 200:
        return error_response(res["error"], code)
    return success_response(message=res["message"], status_code=code)