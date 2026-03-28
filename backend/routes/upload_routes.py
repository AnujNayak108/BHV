import os
import uuid
from flask import Blueprint, request, jsonify, current_app
from flask_jwt_extended import jwt_required, get_jwt_identity
from werkzeug.utils import secure_filename
from models import db, User, Upload

upload_bp = Blueprint('upload', __name__)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}

def allowed_file(filename):
    return '.' in filename and \
           filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

@upload_bp.route('', methods=['POST'])
@jwt_required()
def create_upload():
    current_user_id = get_jwt_identity()

    if 'image' not in request.files:
        return jsonify({'message': 'No image file provided'}), 400

    file = request.files['image']
    if file.filename == '':
        return jsonify({'message': 'No image selected'}), 400

    if not allowed_file(file.filename):
        return jsonify({'message': 'Invalid file type'}), 400

    title = request.form.get('title')
    narrative = request.form.get('narrative')
    emotion = request.form.get('emotion')

    if not title or not narrative:
        return jsonify({'message': 'Title and narrative are required'}), 400

    filename = secure_filename(file.filename)
    unique_filename = f"{uuid.uuid4().hex}_{filename}"
    file_path = os.path.join(current_app.config['UPLOAD_FOLDER'], unique_filename)
    file.save(file_path)

    new_upload = Upload(
        title=title,
        narrative=narrative,
        image_path=unique_filename,
        emotion=emotion,
        user_id=current_user_id
    )

    db.session.add(new_upload)
    db.session.commit()

    return jsonify(new_upload.to_dict()), 201

@upload_bp.route('', methods=['GET'])
@jwt_required()
def get_uploads():
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)

    search_query = request.args.get('search', '').lower()
    emotion_filter = request.args.get('emotion', '')

    query = Upload.query

    if not user.is_admin:
        query = query.filter_by(user_id=current_user_id)

    if emotion_filter:
        query = query.filter(Upload.emotion.ilike(emotion_filter))

    if search_query:
        query = query.filter(
            db.or_(
                Upload.title.ilike(f'%{search_query}%'),
                Upload.narrative.ilike(f'%{search_query}%')
            )
        )

    uploads = query.order_by(Upload.timestamp.desc()).all()
    return jsonify([u.to_dict() for u in uploads]), 200

@upload_bp.route('/<int:upload_id>', methods=['DELETE'])
@jwt_required()
def delete_upload(upload_id):
    current_user_id = get_jwt_identity()
    user = User.query.get(current_user_id)
    upload = Upload.query.get(upload_id)

    if not upload:
        return jsonify({'message': 'Upload not found'}), 404

    # Allow if the user owns it (or if they are admin, depending on policy - in MVP we let admin view, maybe delete)
    if str(upload.user_id) != str(current_user_id) and not user.is_admin:
        return jsonify({'message': 'Unauthorized'}), 403

    # Delete file from system
    file_path = os.path.join(current_app.config['UPLOAD_FOLDER'], upload.image_path)
    if os.path.exists(file_path):
        os.remove(file_path)

    db.session.delete(upload)
    db.session.commit()

    return jsonify({'message': 'Upload deleted successfully'}), 200
