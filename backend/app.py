from flask import Flask
from flask_cors import CORS
from app.config.database import init_db
from app.routes import health_bp, auth_bp, expenses_bp, groups_bp, settlements_bp

def create_app():
    app = Flask(__name__)
    
    # Enable CORS
    CORS(app)
    
    # Initialize database
    init_db()
    
    # Register blueprints
    app.register_blueprint(health_bp, url_prefix='/api/health')
    app.register_blueprint(auth_bp, url_prefix='/api/auth')
    app.register_blueprint(expenses_bp, url_prefix='/api/expenses')
    app.register_blueprint(groups_bp, url_prefix='/api/groups')
    app.register_blueprint(settlements_bp, url_prefix='/api/settlements')
    
    return app

app = create_app()

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
