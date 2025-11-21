from flask import Flask, render_template, request, jsonify
import password_gen

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    data = request.get_json()
    letters = int(data["letters"])
    symbols = int(data["symbols"])
    numbers = int(data["numbers"])
    password = password_gen.generate_password(letters, symbols, numbers)
    return jsonify({"password": password})

if __name__ == "__main__":
    app.run(debug=True, host="0.0.0.0", port=5000)