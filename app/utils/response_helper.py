from flask import jsonify

def success_response(data=None, message="Success", code=200, status_code=None):
    http_code = status_code if status_code is not None else code
    
    payload = {
        "status": "success",
        "message": message
    }
    if data is not None:
        payload["data"] = data
        
    return jsonify(payload), http_code

def error_response(message="Error", code=400, status_code=None):
    http_code = status_code if status_code is not None else code
    
    return jsonify({
        "status": "error",
        "message": message
    }), http_code

