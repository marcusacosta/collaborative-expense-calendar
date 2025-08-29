from flask import Blueprint, jsonify

health_bp = Blueprint('health', __name__)

@health_bp.route('/health', methods=['GET'])
def health_check():
    """Health check endpoint for the API"""
    return jsonify({
        "status": "ok",
        "message": "Collaborative Expense Calendar API is running",
        "version": "1.0.0"
    })
