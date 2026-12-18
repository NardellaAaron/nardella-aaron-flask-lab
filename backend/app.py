from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)


@app.get("/api/profilo")
def profilo():
    return jsonify({
        "nome": "Aaron",
        "ruolo": "studente",
        "linguaggi": ["Python", "TypeScript", "SQL"],
    })


@app.get("/api/saluto/<nome>")
def saluto(nome):
    return jsonify({"messaggio": f"Ciao, {nome}!"})


if __name__ == "__main__":
    app.run(debug=True, port=5001)
