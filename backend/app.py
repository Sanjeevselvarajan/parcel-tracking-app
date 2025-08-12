# from flask import Flask, request, jsonify
# from flask_cors import CORS
# import uuid

# app = Flask(__name__)
# CORS(app)  # Allow requests from React frontend

# # In-memory storage for parcels
# parcels = {}

# # Home route
# @app.route('/')
# def home():
#     return jsonify({"message": "Parcel Tracking API is running"})

# # Add a new parcel
# @app.route('/add-parcel', methods=['POST'])
# def add_parcel():
#     data = request.json
#     parcel_id = str(uuid.uuid4())[:8]  # Generate short unique ID
#     parcels[parcel_id] = {
#         "id": parcel_id,
#         "sender": data.get("sender"),
#         "receiver": data.get("receiver"),
#         "status": "Pending"
#     }
#     return jsonify({"message": "Parcel added successfully", "parcel_id": parcel_id})

# # Track a parcel
# @app.route('/track-parcel/<parcel_id>', methods=['GET'])
# def track_parcel(parcel_id):
#     parcel = parcels.get(parcel_id)
#     if not parcel:
#         return jsonify({"error": "Parcel not found"}), 404
#     return jsonify(parcel)

# # Update parcel status
# @app.route('/update-status/<parcel_id>', methods=['PUT'])
# def update_status(parcel_id):
#     if parcel_id not in parcels:
#         return jsonify({"error": "Parcel not found"}), 404
#     data = request.json
#     parcels[parcel_id]["status"] = data.get("status", parcels[parcel_id]["status"])
#     return jsonify({"message": "Status updated successfully", "parcel": parcels[parcel_id]})

# if __name__ == '__main__':
#     app.run(debug=True)

# #########################################2

from flask import Flask, request, jsonify
from flask_cors import CORS
import uuid

app = Flask(__name__)
CORS(app)

# In-memory storage for parcels
parcels = {}

@app.route('/')
def home():
    return jsonify({"message": "Parcel Tracking API is running"})

@app.route('/add-parcel', methods=['POST'])
def add_parcel():
    data = request.json
    parcel_id = str(uuid.uuid4())[:8]
    parcels[parcel_id] = {
        "id": parcel_id,
        "sender": data.get("sender"),
        "receiver": data.get("receiver"),
        "status": "Pending"
    }
    return jsonify({"message": "Parcel added successfully", "parcel_id": parcel_id})

@app.route('/track-parcel/<parcel_id>', methods=['GET'])
def track_parcel(parcel_id):
    parcel = parcels.get(parcel_id)
    if not parcel:
        return jsonify({"error": "Parcel not found"}), 404
    return jsonify(parcel)

@app.route('/update-status/<parcel_id>', methods=['PUT'])
def update_status(parcel_id):
    if parcel_id not in parcels:
        return jsonify({"error": "Parcel not found"}), 404
    data = request.json
    parcels[parcel_id]["status"] = data.get("status", parcels[parcel_id]["status"])
    return jsonify({"message": "Status updated successfully", "parcel": parcels[parcel_id]})

if __name__ == '__main__':
    app.run(debug=True)
