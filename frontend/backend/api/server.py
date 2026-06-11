from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests

app = FastAPI()

# =====================================
# CORS
# =====================================
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# =====================================
# OPENWEATHER API
# =====================================
API_KEY = "7179e6926be50e3ff20e77b16b744904"

# =====================================
# STORAGE
# =====================================
REPORTS = []

# =====================================
# HOME
# =====================================
@app.get("/")
def home():
    return {
        "message": "AI-GIS Disaster Intelligence API Running"
    }

# =====================================
# WEATHER
# =====================================
@app.get("/weather")
def weather():

    lat = 30.3165
    lon = 78.0322

    url = (
        f"https://api.openweathermap.org/data/2.5/weather"
        f"?lat={lat}"
        f"&lon={lon}"
        f"&appid={API_KEY}"
        f"&units=metric"
    )

    response = requests.get(url)
    data = response.json()

    return {
        "temperature": data["main"]["temp"],
        "humidity": data["main"]["humidity"],
        "pressure": data["main"]["pressure"],
        "wind": data["wind"]["speed"],
        "weather": data["weather"][0]["description"],
    }

# =====================================
# WATERLOGGING
# =====================================
@app.get("/waterlogging")
def waterlogging():

    return {
        "location": "Rajpur Road",
        "current_depth": 55,
        "predicted_depth": 72,
        "risk": "Critical"
    }

# =====================================
# AI PREDICTION
# =====================================
@app.get("/prediction")
def prediction():

    lat = 30.3165
    lon = 78.0322

    weather = requests.get(
        f"https://api.openweathermap.org/data/2.5/weather?lat={lat}&lon={lon}&appid={API_KEY}&units=metric"
    ).json()

    temp = weather["main"]["temp"]
    humidity = weather["main"]["humidity"]
    wind = weather["wind"]["speed"]

    score = (
        humidity * 0.5 +
        wind * 5 +
        temp * 0.3
    )

    probability = min(100, round(score))

    if probability >= 80:
        risk = "HIGH"

    elif probability >= 60:
        risk = "MEDIUM"

    else:
        risk = "LOW"

    return {
        "location": "Dehradun",
        "temperature": temp,
        "humidity": humidity,
        "wind": wind,
        "probability": probability,
        "risk": risk,
        "reasons": [
            f"Humidity = {humidity}%",
            f"Wind = {wind} m/s",
            f"Temperature = {temp}°C"
        ]
    }

# =====================================
# RISK ZONES
# =====================================
@app.get("/risk-zones")
def risk_zones():

    weather = requests.get(
        f"https://api.openweathermap.org/data/2.5/weather?lat=30.3165&lon=78.0322&appid={API_KEY}&units=metric"
    ).json()

    humidity = weather["main"]["humidity"]

    if humidity > 80:
        risk = "High"
    elif humidity > 60:
        risk = "Medium"
    else:
        risk = "Low"

    return [
        {
            "name": "Rajpur Road",
            "lat": 30.355,
            "lon": 78.081,
            "risk": risk
        },
        {
            "name": "ISBT",
            "lat": 30.288,
            "lon": 78.012,
            "risk": "Medium"
        },
        {
            "name": "Clock Tower",
            "lat": 30.325,
            "lon": 78.041,
            "risk": "Low"
        }
    ]
# =====================================
# AI ADVISORY
# =====================================
@app.get("/advisory")
def advisory():

    return {
        "risk": "High",
        "actions": [
            "Deploy emergency response teams",
            "Open nearest relief shelter",
            "Issue flood warning",
            "Monitor drainage network",
            "Prepare evacuation vehicles"
        ]
    }

# =====================================
# CITIZEN REPORTS
# =====================================
@app.get("/citizen-reports")
def citizen_reports():
    return REPORTS

@app.post("/report")
def report(data: dict):

    REPORTS.append(data)

    return {
        "message": "Report Saved"
    }

# =====================================
# RESOURCES CARD
# =====================================
@app.get("/resources")
def resources():

    return {
        "sdrf_teams": 15,
        "ndrf_units": 4,
        "rescue_boats": 14,
        "shelters": 8,
        "ambulances": 22
    }

# =====================================
# RESOURCE LOCATIONS
# =====================================
@app.get("/resource-locations")
def resource_locations():

    return [
        {
            "name": "NDRF Camp",
            "lat": 30.325,
            "lon": 78.041
        },
        {
            "name": "Relief Shelter",
            "lat": 30.315,
            "lon": 78.021
        },
        {
            "name": "Ambulance Base",
            "lat": 30.335,
            "lon": 78.061
        }
    ]
REPORTS = [
    {
        "location": "Rajpur Road",
        "report": "Waterlogging reported",
        "severity": "High"
    },
    {
        "location": "ISBT",
        "report": "Blocked drainage",
        "severity": "Medium"
    },
    {
        "location": "Clock Tower",
        "report": "Traffic congestion due to rain",
        "severity": "Low"
    }
]
@app.get("/citizen-reports")
def citizen_reports():
    return REPORTS

@app.post("/report")
def report(data: dict):

    REPORTS.append(data)

    return {
        "message": "saved"
    }
@app.post("/chat")
def chat(data: dict):

    msg = data["message"].lower()

    if "flood" in msg:
        answer = "Flood risk currently medium in Dehradun."

    elif "shelter" in msg:
        answer = "Nearest shelter is ISBT Relief Camp."

    elif "waterlogging" in msg:
        answer = "Rajpur Road currently has high waterlogging risk."

    else:
        answer = "Monitoring disaster intelligence network."

    return {
        "answer": answer
    }