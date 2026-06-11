import requests

API_KEY = "YOUR_KEY"

url = (
    f"https://api.openweathermap.org/data/2.5/weather"
    f"?lat=30.3165"
    f"&lon=78.0322"
    f"&appid={API_KEY}"
    f"&units=metric"
)

response = requests.get(url)

print("Status Code:", response.status_code)
print(response.text)