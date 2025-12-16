from flask import Flask, jsonify, request
from flask_cors import CORS
import uuid

app = Flask(__name__)
CORS(app)

tasks = []

def classify_mood(title):
    title = title.lower()
    if any(w in title for w in ["urgent", "asap", "now"]):
        return "⚡ Urgent"
    if any(w in title for w in ["creative", "idea", "design"]):
        return "💡 Creative"
    if any(w in title for w in ["focus", "important", "work"]):
        return "🔥 High Focus"
    return "🌱 Calm"

@app.get("/tasks")
def get_tasks():
    return jsonify(tasks)

@app.post("/tasks")
def add_task():
    data = request.json
    new_task = {
        "id": str(uuid.uuid4()),
        "title": data["title"],
        "completed": False,
        "mood": classify_mood(data["title"]) 
    }
    tasks.append(new_task)
    return jsonify(new_task), 201

@app.put("/tasks/<task_id>/complete")
def complete_task(task_id):
    for t in tasks:
        if t["id"] == task_id:
            t["completed"] = True
            return jsonify(t)
    return {"error": "Not found"}, 404

@app.delete("/tasks/<task_id>")
def delete_task(task_id):
    global tasks
    tasks = [t for t in tasks if t["id"] != task_id]
    return {"success": True}

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=8080)

