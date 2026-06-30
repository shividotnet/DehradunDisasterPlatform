from backend.database.database import Base, engine, get_db
from backend.database.models import Volunteer

from sqlalchemy.orm import Session
from fastapi import Depends
from dotenv import load_dotenv
import os
import re

load_dotenv()

OPENWEATHER_API_KEY = os.getenv("OPENWEATHER_API_KEY")
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import requests

from dotenv import load_dotenv
from google import genai
import os
from dotenv import load_dotenv


app = FastAPI()
Base.metadata.create_all(bind=engine)

load_dotenv()

client = genai.Client(
    api_key=os.getenv("GEMINI_API_KEY")
)

print("Gemini loaded")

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

    city = "Dehradun"

    url = (
        f"https://api.openweathermap.org/data/2.5/weather"
        f"?q={city}&appid={API_KEY}&units=metric"
    )

    try:

        response = requests.get(url)

        data = response.json()
        print("WEATHER DATA:", data)

        print(data)

        if "main" not in data:

            return {
                "temperature": 35,
                "humidity": 60,
                "pressure": 1005,
                "wind": 4,
                "weather": "Unavailable",
                "rainfall": 0
            }

        rainfall = 0

        if "rain" in data:
            rainfall = data["rain"].get("1h", 0)

        return {
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "pressure": data["main"]["pressure"],
            "wind": data["wind"]["speed"],
            "weather": data["weather"][0]["description"],
            "rainfall": rainfall,
        }

    except Exception as e:

        print("WEATHER ERROR:", e)

        return {
            "temperature": 35,
            "humidity": 60,
            "pressure": 1005,
            "wind": 4,
            "weather": "Unavailable",
            "rainfall": 0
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
@app.get("/prediction-center")
def prediction_center():

    weather_data = weather()

    humidity = weather_data["humidity"]
    wind = weather_data["wind"]
    temp = weather_data["temperature"]
    rainfall = weather_data["rainfall"]

    flood_risk = min(
        100,
        round(
            rainfall * 12 +
            humidity * 0.5 +
            wind * 3
        )
    )

    landslide_risk = min(
        100,
        round(
            rainfall * 10 +
            humidity * 0.4
        )
    )

    heatwave_risk = min(
        100,
        round(
            max(0, temp - 30) * 5
        )
    )

    # Alert Level
    if flood_risk >= 75:
        alert = "High"
    elif flood_risk >= 45:
        alert = "Medium"
    else:
        alert = "Low"

    recommendations = []

    if flood_risk > 70:
        recommendations.append("Deploy SDRF teams immediately.")
        recommendations.append("Issue flood warning to citizens.")
        recommendations.append("Keep rescue boats on standby.")

    if landslide_risk > 60:
        recommendations.append("Close vulnerable hill roads.")
        recommendations.append("Monitor landslide-prone slopes.")

    if heatwave_risk > 70:
        recommendations.append("Issue heatwave advisory.")
        recommendations.append("Increase drinking water stations.")

    if rainfall > 15:
        recommendations.append("Clear blocked drains.")
        recommendations.append("Inspect river water levels.")

    if len(recommendations) == 0:
        recommendations.append("Weather conditions are stable.")
        recommendations.append("Continue routine monitoring.")

    return {
        "flood_risk": flood_risk,
        "landslide_risk": landslide_risk,
        "heatwave_risk": heatwave_risk,

        "rainfall_forecast": round(rainfall, 1),

        "temperature": temp,
        "humidity": humidity,
        "wind": wind,

        "alert_level": alert,

        "recommendations": recommendations
    }


@app.get("/prediction")
def prediction():
    return prediction_center()


@app.get("/alert")
def alert():

    prediction_data = prediction_center()
    water_data = waterlogging()

    score = prediction_data["flood_risk"]

    if water_data["predicted_depth"] > 70:
        score += 20

    if score > 100:
        score = 100

    if score >= 80:
        level = "RED"
        message = "Critical flood risk detected"

    elif score >= 60:
        level = "ORANGE"
        message = "Moderate flood risk"

    elif score >= 40:
        level = "YELLOW"
        message = "Monitor conditions"

    else:
        level = "GREEN"
        message = "Normal conditions"

    return {
        "level": level,
        "score": score,
        "message": message,
        "location": water_data["location"]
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
        "severity": "High",
        "lat": 30.355,
        "lon": 78.081
    },
    {
        "location": "ISBT",
        "report": "Blocked drainage",
        "severity": "Medium",
        "lat": 30.288,
        "lon": 78.012
    },
    {
        "location": "Clock Tower",
        "report": "Traffic congestion due to rain",
        "severity": "Low",
        "lat": 30.325,
        "lon": 78.041
    }
]

@app.get("/citizen-reports")
def citizen_reports():
    return REPORTS

@app.post("/report")
def report(data: dict):

    REPORTS.append({
        "location": data.get("location"),
        "report": data.get("report"),
        "severity": data.get("severity", "Low"),
        "lat": data.get("lat"),
        "lon": data.get("lon")
    })

    return {
        "message": "saved"
    }
# =====================================
# AI CHATBOT
# =====================================

# =====================================
# AI CHATBOT (OPENAI)
# =====================================

@app.post("/chat")
def chat(data: dict):

    question = data.get("message", "")

    weather_data = weather()
    prediction_data = prediction()
    resource_data = resources()

    prompt = f"""
    You are an AI Disaster Management Assistant for Dehradun.

    Weather:
    {weather_data}

    Prediction:
    {prediction_data}

    Resources:
    {resource_data}

    Citizen Reports:
    {REPORTS}

    User Question:
    {question}

    Give concise practical answers.
    """

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return {
            "answer": response.text
        }

    except Exception as e:

        print("GEMINI ERROR:", e)

        return {
            "answer": "⚠️ AI service is currently busy. Please try again in a few seconds."
        }
@app.get("/test-ai")
def test_ai():

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents="Say hello in one sentence."
        )

        return {
            "answer": response.text
        }

    except Exception as e:

        return {
            "error": str(e)
        }
@app.get("/dashboard-stats")
def dashboard_stats():

    reports = len(REPORTS)

    high_risk = len(
        [
            r
            for r in REPORTS
            if r["severity"] == "High"
        ]
    )

    resource_data = resources()

    resources_active = (
        resource_data["sdrf_teams"]
        + resource_data["ndrf_units"]
        + resource_data["ambulances"]
    )

    shelters = resource_data["shelters"]

    return {
        "active_incidents": reports,
        "high_risk_zones": high_risk,
        "resources_active": resources_active,
        "shelters_open": shelters,
    }
@app.get("/critical-areas")
def critical_areas():

    return sorted(
        REPORTS,
        key=lambda x: {
            "High": 3,
            "Medium": 2,
            "Low": 1
        }.get(x["severity"], 0),
        reverse=True
    )
@app.get("/incident-feed")
def incident_feed():
    return REPORTS[-10:]

@app.get("/ai-forecast")
def ai_forecast():

    weather_data = weather()

    prompt = f"""
    Current Weather:
    {weather_data}

    Give a short disaster forecast
    for Dehradun in 3 bullet points.
    """

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt
        )

        return {
            "summary": response.text
        }

    except Exception:

        return {
            "summary":
            "Forecast unavailable."
        }
@app.get("/incident-feed")
def incident_feed():

    incidents = []

    for report in REPORTS[-15:]:

        incidents.append({
            "time": "Just Now",
            "location": report["location"],
            "report": report["report"],
            "severity": report["severity"]
        })

    return incidents[::-1]
@app.get("/analytics")
def analytics():

    reports = citizen_reports()

    prediction = prediction_center()

    resources_data = resources()

    return {

        "summary": {

            "incidents": len(reports),

            "resources": (
                resources_data["ambulances"]
                + resources_data["sdrf_teams"]
                + resources_data["ndrf_units"]
            ),

            "response_time": 7.3,

            "reports_today": len(reports)
        },

        "flood_trend":[

            {"month":"Jan","value":18},

            {"month":"Feb","value":26},

            {"month":"Mar","value":41},

            {"month":"Apr","value":52},

            {"month":"May","value":74},

            {"month":"Jun","value":prediction["flood_risk"]}

        ],

        "reports_by_zone":[

            {
                "zone":r["location"],
                "reports":1
            }

            for r in reports

        ],

        "risk_distribution":[

            {
                "name":"Flood",
                "value":prediction["flood_risk"]
            },

            {
                "name":"Landslide",
                "value":prediction["landslide_risk"]
            },

            {
                "name":"Heatwave",
                "value":prediction["heatwave_risk"]
            }

        ],
"summary_text": (
    f"Current flood risk is {prediction['flood_risk']}%. "
    f"Landslide risk is {prediction['landslide_risk']}%. "
    f"Heatwave risk is {prediction['heatwave_risk']}%. "
    f"Weather conditions are being monitored continuously."
)
    }
from datetime import datetime
import feedparser


@app.get("/news")
def get_news():

    rss = (
        "https://news.google.com/rss/search?"
        "q=Dehradun+OR+Uttarakhand+disaster+OR+flood+OR+landslide"
        "&hl=en-IN&gl=IN&ceid=IN:en"
    )

    feed = feedparser.parse(rss)

    articles = []

    for item in feed.entries[:10]:

        title = item.title

        category = "General"

        severity = "Green"

        text = title.lower()

        if "flood" in text or "waterlogging" in text:
            category = "Flood"
            severity = "Orange"

        elif "landslide" in text:
            category = "Landslide"
            severity = "Red"

        elif "rain" in text:
            category = "Weather"
            severity = "Yellow"

        elif "fire" in text:
            category = "Fire"
            severity = "Red"

        articles.append(
            {
                "title": title,
                "description": re.sub(
    "<.*?>",
    "",
    getattr(item, "summary", "")
),
                "source": getattr(item, "source", {}).get("title", "Google News"),
                "time": getattr(item, "published", ""),
                "category": category,
                "severity": severity,
                "link": item.link,
            }
        )

    prediction = prediction_center()

    prompt = f"""
    You are an AI Disaster Intelligence Assistant.

    Weather:
    {weather()}

    Prediction:
    {prediction}

    Latest News:
    {articles}

    Give a concise operational summary
    in under 100 words.
    """

    try:

        response = client.models.generate_content(
            model="gemini-2.5-flash",
            contents=prompt,
        )

        summary = response.text

    except Exception:

        summary = (
            "No AI summary available at this time."
        )

    return {

        "last_updated":
            datetime.now().strftime("%d %b %Y %I:%M %p"),

        "alert_level":
            prediction["alert_level"],

        "summary":
            summary,

        "news":
            articles

    }
@app.post("/volunteers/register")
def register_volunteer(
    volunteer: dict,
    db: Session = Depends(get_db),
):

    new_volunteer = Volunteer(
        name=volunteer["name"],
        email=volunteer["email"],
        phone=volunteer["phone"],
        age=int(volunteer["age"]),
        address=volunteer["address"],
        skill=volunteer["skill"],
        experience=int(volunteer["experience"])
        if volunteer["experience"]
        else 0,
        availability=volunteer["availability"],
    )

    db.add(new_volunteer)
    db.commit()
    db.refresh(new_volunteer)

    return {
        "message": "Volunteer registered successfully."
    }
@app.get("/volunteers")
def get_volunteers(db: Session = Depends(get_db)):

    volunteers = db.query(Volunteer).all()

    available = 0
    busy = 0
    offline = 0
    medical = 0

    data = []

    for v in volunteers:

        if v.availability == "Available":
            available += 1

        elif v.availability == "Busy":
            busy += 1

        else:
            offline += 1

        if v.skill == "Medical":
            medical += 1

        data.append({
            "id": v.id,
            "name": v.name,
            "email": v.email,
            "phone": v.phone,
            "age": v.age,
            "address": v.address,
            "skill": v.skill,
            "experience": v.experience,
            "availability": v.availability
        })

    return {

        "overview":{

            "total":len(data),

            "available":available,

            "busy":busy,

            "offline":offline,

            "medical":medical

        },

        "volunteers":data

    }