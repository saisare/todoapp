from flask import Flask, request, jsonify
from flask_cors import CORS
import requests
import os
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)
CORS(app)

# Configuration API REST Supabase (WORKAROUND pour IPv6)
SUPABASE_URL = os.getenv("SUPABASE_URL", "https://wzoxyqkwybmyllsoxbve.supabase.co")
SUPABASE_KEY = os.getenv("SUPABASE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Ind6b3h5cWt3eWJteWxsc294YnZlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjU5MTgwNDAsImV4cCI6MjA4MTQ5NDA0MH0.vp0nICGPbUx04L8bKIiR0ovSj9MIP5URwIveak2Uou4")
HEADERS = {
    "apikey": SUPABASE_KEY,
    "Authorization": f"Bearer {SUPABASE_KEY}",
    "Content-Type": "application/json"
}

print("✓ Configuration API REST Supabase chargée")

# LISTER LES TÂCHES
@app.route("/todos", methods=["GET"])
def get_todos():
    try:
        resp = requests.get(
            f"{SUPABASE_URL}/rest/v1/todo?order=id.desc",
            headers=HEADERS
        )
        return jsonify(resp.json()), resp.status_code
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# AJOUTER UNE TÂCHE
@app.route("/todos", methods=["POST"])
def add_todo():
    try:
        title = request.json["title"]
        data = {"title": title, "done": False}
        resp = requests.post(
            f"{SUPABASE_URL}/rest/v1/todo",
            headers=HEADERS,
            json=data
        )
        return jsonify({"message": "Tâche ajoutée"}), resp.status_code
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# CHANGER L'ÉTAT
@app.route("/todos/<int:id>/toggle", methods=["POST"])
def toggle_todo(id):
    try:
        # Récupérer l'état actuel
        resp_get = requests.get(
            f"{SUPABASE_URL}/rest/v1/todo?id=eq.{id}",
            headers=HEADERS
        )
        todos = resp_get.json()
        if not todos:
            return jsonify({"error": "Tâche non trouvée"}), 404
        
        current_done = todos[0]["done"]
        resp = requests.patch(
            f"{SUPABASE_URL}/rest/v1/todo?id=eq.{id}",
            headers=HEADERS,
            json={"done": not current_done}
        )
        return jsonify({"message": "Statut modifié"}), resp.status_code
    except Exception as e:
        return jsonify({"error": str(e)}), 500

# SUPPRIMER
@app.route("/todos/<int:id>", methods=["DELETE"])
def delete_todo(id):
    try:
        resp = requests.delete(
            f"{SUPABASE_URL}/rest/v1/todo?id=eq.{id}",
            headers=HEADERS
        )
        return jsonify({"message": "Tâche supprimée"}), resp.status_code
    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == "__main__":
    app.run(debug=True)
