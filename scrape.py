import urllib.request
import re

def scrape(keyword):
    url = f"https://unsplash.com/s/photos/{keyword}"
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        html = urllib.request.urlopen(req).read().decode('utf-8')
        ids = list(set(re.findall(r'photo-[a-zA-Z0-9\-]+-([a-zA-Z0-9_]{11})', html)))
        print(f"--- {keyword} ---")
        print(ids[:10])
    except Exception as e:
        print(e)
        
scrape("indian-wedding")
scrape("south-indian-wedding")
scrape("haldi-ceremony")
scrape("mehndi")
