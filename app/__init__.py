from flask import Flask
from app.config import Config
from app.models.lahan_model import db

def create_app():
    app = Flask(__name__)
    app.config.from_object(Config)

    db.init_app(app)

    with app.app_context():
        db.create_all()

    from app.routes.lahan_routes import lahan_bp
    app.register_blueprint(lahan_bp)

    return app