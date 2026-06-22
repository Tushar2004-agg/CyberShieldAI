import joblib

model = joblib.load("phishing_model.pkl")
vectorizer = joblib.load("vectorizer.pkl")

def predict_email(text: str):

    transformed = vectorizer.transform([text])

    prediction = model.predict(transformed)[0]

    probability = model.predict_proba(transformed)[0]

    return {
        "prediction": int(prediction),
        "confidence": float(max(probability))
    }