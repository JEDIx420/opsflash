import os
import urllib.request
import urllib.error

tools = {
    "google_analytics": "analytics.google.com",
    "google_ads": "ads.google.com",
    "meta": "meta.com",
    "hubspot": "hubspot.com",
    "procore": "procore.com",
    "fieldwire": "fieldwire.com",
    "stack": "stackct.com",
    "sage": "sage.com",
    "clio": "clio.com",
    "lawpay": "lawpay.com",
    "netdocuments": "netdocuments.com",
    "buildertrend": "buildertrend.com",
    "houzz": "houzz.com",
    "aurorasolar": "aurorasolar.com",
    "salesforce": "salesforce.com",
    "quickbooks": "quickbooks.intuit.com",
    "stripe": "stripe.com"
}

output_dir = "public/logos"
os.makedirs(output_dir, exist_ok=True)

print("Fetching logos via Clearbit API...")

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.3'
}

for name, domain in tools.items():
    url = f"https://logo.clearbit.com/{domain}"
    req = urllib.request.Request(url, headers=headers)
    try:
        with urllib.request.urlopen(req, timeout=15) as response:
            filepath = os.path.join(output_dir, f"{name}.png")
            with open(filepath, 'wb') as f:
                f.write(response.read())
            print(f"[SUCCESS] Downloaded {name}.png")
    except urllib.error.HTTPError as e:
        print(f"[FAILED] HTTP Error for {name} ({domain}): {e.code}")
    except Exception as e:
        print(f"[ERROR] {name}: {str(e)}")

print("Done! Logos are ready in /public/logos/")
