from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import pandas as pd
import re
import os
from urllib.parse import urlparse

# ------------------ APP SETUP ------------------
app = Flask(__name__)
CORS(app)

# ------------------ ABSOLUTE PATHS ------------------
BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "randomforest.pkl")
FEATURE_PATH = os.path.join(BASE_DIR, "feature_names.pkl")

# ------------------ LOAD MODEL & FEATURES ------------------
import os
import pickle

BASE_DIR = os.path.dirname(os.path.abspath(__file__))

MODEL_PATH = os.path.join(BASE_DIR, "randomforest.pkl")
FEATURE_PATH = os.path.join(BASE_DIR, "feature_names.pkl")

with open(MODEL_PATH, "rb") as f:
    model = pickle.load(f)

with open(FEATURE_PATH, "rb") as f:
    feature_names = pickle.load(f)


# ------------------ FEATURE EXTRACTION ------------------
from urllib.parse import urlparse
import re

def extract_url_features(url):
    url = url.strip().lower()

    # ---- SAFE URL PARSING ----
    try:
        parsed = urlparse(url)
        hostname = parsed.hostname or ""
        path = parsed.path or ""
        scheme = parsed.scheme or ""
    except ValueError:
        # Fallback for malformed / IPv6-broken URLs
        hostname = ""
        path = ""
        scheme = ""

    return {
        "length_url": len(url),
        "length_hostname": len(hostname),
        "length_path": len(path),

        "nb_dots": url.count('.'),
        "nb_hyphens": url.count('-'),
        "nb_at": url.count('@'),
        "nb_qm": url.count('?'),
        "nb_and": url.count('&'),
        "nb_eq": url.count('='),

        "nb_underscore": url.count('_'),
        "nb_percent": url.count('%'),
        "nb_slash": url.count('/'),
        "nb_digits": sum(c.isdigit() for c in url),

        "has_ip": int(bool(re.search(r'\d+\.\d+\.\d+\.\d+', url))),
        "has_https": int(scheme == "https"),
        "http_in_path": int("http" in path),
        "has_www": int("www" in hostname),

        "subdomain_count": hostname.count("."),

        "suspicious_words": int(any(
            w in url for w in [
                "login", "signin", "verify", "update",
                "secure", "account", "bank", "confirm"
            ]
        )),
    }


# ------------------ BUILD FEATURE VECTOR ------------------
def build_feature_vector(url):
    features = extract_url_features(url)

    X = pd.DataFrame(
        [[features[f] for f in feature_names]],
        columns=feature_names
    )

    return X

# ------------------ ROUTES ------------------
@app.route("/")
def home():
    return "✅ Phishing Detection API is running"

@app.route("/predict", methods=["POST"])
def predict():
    data = request.get_json()
    url = data.get("url", "").strip()

    if not url:
        return jsonify({"error": "URL is required"}), 400

    X = build_feature_vector(url)

    proba = model.predict_proba(X)[0]
    phishing_prob = proba[1]  # class 1 = phishing

    if phishing_prob < 0.30:
        result = "Legitimate"
        risk = "Low"
    elif phishing_prob < 0.60:
        result = "Suspicious"
        risk = "Medium"
    else:
        result = "Phishing"
        risk = "High"

    return jsonify({
        "url": url,
        "result": result,
        "risk": risk,
        "confidence": round(phishing_prob * 100, 2)
    })

# ------------------ RUN ------------------
if __name__ == "__main__":
    app.run(debug=True)
