from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password_hash = db.Column(db.String(255), nullable=False)
    is_admin = db.Column(db.Boolean, default=False)
    uploads = db.relationship('Upload', backref='author', lazy=True)

class Upload(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(150), nullable=False)
    narrative = db.Column(db.Text, nullable=False)
    image_path = db.Column(db.String(255), nullable=False)
    emotion = db.Column(db.String(50), nullable=True) # happy, sad, anxious, calm
    user_id = db.Column(db.Integer, db.ForeignKey('user.id'), nullable=False)
    timestamp = db.Column(db.DateTime, default=datetime.utcnow)

    def to_dict(self):
        return {
            'id': self.id,
            'title': self.title,
            'narrative': self.narrative,
            'image_path': self.image_path,
            'emotion': self.emotion,
            'user_id': self.user_id,
            'timestamp': self.timestamp.isoformat() + 'Z' if self.timestamp else None,
            'author_email': self.author.email if self.author else None
        }
