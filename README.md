URL Shortener API
A serverless URL shortening service built on Cloudflare Workers, using Cloudflare D1 as the database. Given a long URL, it generates a short code and redirects visitors from the short link to the original destination.
Demo
This project runs locally via Wrangler's dev server and is deploy-ready for Cloudflare's global network. See the Setup and Deployment sections below to run it yourself in under 5 minutes.
Architecture
```
Client → Cloudflare Worker (edge compute) → Cloudflare D1 (SQL database)
```
Cloudflare Workers: Serverless compute running on Cloudflare's global edge network, handling incoming HTTP requests
Cloudflare D1: A serverless SQL database (SQLite-based) storing the mapping between short codes and original URLs
Wrangler CLI: Used for local development and deployment
Features
`POST /shorten` — accepts a JSON body with a `url` field, returns a generated short code and short URL
`GET /:shortCode` — redirects to the original URL associated with that short code
Returns a 404 response for unrecognized short codes
Runs entirely on Cloudflare's free tier with no server management required
Tech Stack
JavaScript (Cloudflare Workers runtime)
Cloudflare D1 (SQLite-compatible serverless database)
Wrangler CLI for local dev and deployment
Getting Started
Prerequisites
Node.js installed
A free Cloudflare account
Setup
```bash
# Clone the repo
git clone https://github.com/RehmatFatima/url-shortener-cloudflare.git
cd url-shortener-cloudflare

# Install dependencies
npm install

# Create your own D1 database (update wrangler.jsonc with your database_id)
wrangler d1 create url-shortener-db

# Apply the schema
wrangler d1 execute url-shortener-db --local --file=./schema.sql

# Run locally
npm run dev
```
Usage
Shorten a URL:
```bash
curl -X POST http://127.0.0.1:8787/shorten \
  -H "Content-Type: application/json" \
  -d '{"url": "https://www.example.com"}'
```
Response:
```json
{"shortUrl":"http://127.0.0.1:8787/abc123","shortCode":"abc123"}
```
Visit the short URL in a browser — it redirects to the original destination.
Deployment
```bash
npm run deploy
```
This deploys the Worker to Cloudflare's global network and applies the D1 schema to the production database. Requires a verified Cloudflare account email.
What I Learned
How serverless edge computing differs from traditional server-based deployment
Designing a simple REST API with request routing based on HTTP method and path
Working with a serverless SQL database (D1) and writing schema migrations
Using Wrangler CLI for local development and cloud deployment
Debugging real-world issues such as accidental git repository scope and Cloudflare account verification requirements
Future Improvements
Add custom short code input (let users choose their own alias)
Add click analytics (track how many times each short URL is visited)
Add expiration dates for short URLs
Scope down database permissions to least-privilege access (currently using broad access for simplicity during development)
Add a simple frontend UI instead of requiring API calls via curl/Postman
License
MIT