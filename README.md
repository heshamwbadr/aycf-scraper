# ✈️ AYCF Scraper

This is a real-time flight scraper for Wizz Air’s "All You Can Fly" (AYCF) subscription program.  
It uses **Node.js**, **Express**, and **Playwright** to log in with your Wizz credentials, scrape eligible AYCF flights, and return results via a REST API.

---

## 🚀 Features

- Logs into your AYCF account using Playwright
- Scrapes flight cards with route, date, and price
- Exposes a `/scrape` POST endpoint for real-time data
- Secure credentials using `.env`
- Ready to connect with Leap or other apps

---

## 🛠️ Setup Instructions

### 1. Clone the repo
```bash
git clone https://github.com/heshamwbadr/aycf-scraper.git
cd aycf-scraper