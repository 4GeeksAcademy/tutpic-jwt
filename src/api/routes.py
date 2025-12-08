"""
This module takes care of starting the API Server, Loading the DB and Adding the endpoints
"""
from flask import Flask, request, jsonify, url_for, Blueprint
from api.models import db, User
from api.utils import generate_sitemap, APIException
from flask_cors import CORS

from flask_bcrypt import Bcrypt
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from datetime import timedelta

jwt= JWTManager()
bcrypt = Bcrypt()

api = Blueprint('api', __name__)

# Allow CORS requests to this API
CORS(api)


@api.route('/hello', methods=['POST', 'GET'])
def handle_hello():

    response_body = {
        "message": "Hello! I'm a message that came from the backend, check the network tab on the google inspector and you will see the GET request"
    }

    return jsonify(response_body), 200


@api.route("/signup", methods=["POST"])
def user_create():
    try:
        data = request.get_json()

        if not data:
            return jsonify({"msg": "No se recivió informacion", "ok": False}), 400

        username = data.get("username")
        password = data.get("password")
        email = data.get("email")

        if not (username and password and email):
            return jsonify({"msg": "No se recivió informacion completa", "ok": False, "errorType": "empty_data"}), 400

        check_user = User.query.filter_by(username=username).first()
        check_email = User.query.filter_by(email=email).first()

        if check_user:
            return jsonify({"msg": f"Ya existe el usuario {check_user.username}", "ok": False, "errorType": "repeated_user"}), 409

        if check_email:
            return jsonify({"msg": f"Ya existe usuario con email {check_email.email}", "ok": False, "errorType": "repeated_email"}), 409
        
        password_hash = bcrypt.generate_password_hash(password).decode("utf-8")

        new_user = User(email=email,username=username,is_active=True,password=password_hash)

        db.session.add(new_user)
        db.session.commit()

        return jsonify(({"msg":"Usuario creado con éxito","ok":True,"user":new_user.serialize()})),201
    
    except Exception as e:
        return jsonify({"errorType":str(e),"ok":False}),500


@api.route("/login", methods=["POST"])
def user_login():
    try:
        data = request.get_json()

        if not data:
            return {"msg": "No se recivió informacion", "ok": False}, 400
        
        username = data.get("username")
        password = data.get("password")
        email = data.get("email")

        if not((username or email) and password):
            return jsonify({"msg":"Faltan datos requeridos","ok":False}),400

        if username:
            check_user = User.query.filter_by(username=username).first()
        elif email:
            check_user = User.query.filter_by(email=email).first()
        
        if not check_user:
            return jsonify({"msg":"No existe el usuario","ok":False}),404
        
        result = bcrypt.check_password_hash(check_user.password, password)

        if not result:
            return jsonify({"msg":"Contraseña incorrecta","ok":False}),400
        
        access_token = create_access_token(identity=check_user.id, expires_delta=timedelta(days=1))

        return jsonify({"msg":"Login exitoso","access_token":access_token,"ok":True, "user":check_user.serialize()}),200
        
    except Exception as e:
        return jsonify({"errorType":str(e),"ok":False}),500
        
