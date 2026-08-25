# IP Lookup MVP

A lightweight and secure IP address lookup application built with Vanilla JavaScript.

The application allows users to enter an IPv4 or IPv6 address and retrieve geographic and network information through the IPstack API.

## Features

* IPv4 validation
* IPv6 validation
* IPv4-mapped IPv6 support
* IP address lookup
* Country information
* Region and city information
* Latitude and longitude
* Timezone
* ISP information
* Loading state
* User-friendly error handling
* Network error handling
* Request timeout handling
* HTTP 429 rate-limit handling
* Invalid API response handling
* Result reset between searches
* Input validation before API requests

## Technologies

* HTML5
* CSS3
* Vanilla JavaScript (ES Modules)
* IPstack REST API
* Git / GitHub

## Project Structure

```text
.
├── css/
│   └── style.css
│
├── js/
│   ├── api/
│   │   └── ipstack.js
│   │
│   ├── config/
│   │   ├── config.example.js
│   │   └── config.local.js
│   │
│   ├── ui/
│   │   └── resultsRenderer.js
│   │
│   ├── validation/
│   │   └── ipValidator.js
│   │
│   └── app.js
│
├── index.html
├── .gitignore
└── README.md
```

## Local Setup

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd <PROJECT_DIRECTORY>
```

### 2. Create the local API configuration

Create:

```text
js/config/config.local.js
```

Add:

```javascript
export const API_KEY = "YOUR_IPSTACK_API_KEY";
```

Replace `YOUR_IPSTACK_API_KEY` with your actual IPstack API key.

### 3. Important Security Note

`config.local.js` contains the API key and must never be committed to Git.

The project includes the following rule in `.gitignore`:

```gitignore
js/config/config.local.js
```

A safe example configuration is provided in:

```text
js/config/config.example.js
```

## Running the Project

Because the project uses JavaScript ES Modules, run it through a local development server instead of opening `index.html` directly with `file://`.

For example, you can use VS Code Live Server.

Then open the local development URL provided by the server.

## Validation

The application validates both IPv4 and IPv6 addresses before sending requests to the API.

Examples of valid IPv4 addresses:

```text
1.1.1.1
8.8.8.8
192.168.1.1
```

Examples of valid IPv6 addresses:

```text
::1
2001:4860:4860::8888
2606:4700:4700::1111
```

Invalid values are rejected before reaching the API.

## Error Handling

The application handles several failure scenarios:

* Invalid IP address
* Network connection failure
* Request timeout
* Invalid API response
* API errors
* HTTP 429 rate limiting

For example, when the API rate limit is reached:

```text
Too many requests. Please wait a moment and try again.
```

## Security

Current security measures include:

* Input validation
* URL encoding of user input
* API response validation
* Request timeout using `AbortController`
* API error handling
* Rate-limit handling
* Local API key configuration
* `.gitignore` protection for the local API key

### Important

This version communicates with IPstack directly from the browser.

Therefore, the API key cannot be considered fully secret in a production frontend application.

The planned production architecture is:

```text
Frontend
   ↓
Laravel API
   ↓
IPstack API
```

The IPstack API key will then be stored server-side using Laravel environment configuration.

## Testing

The following scenarios have been tested:

* IPv4 validation
* IPv6 validation
* Invalid IP validation
* Successful API lookup
* Invalid API key
* Network failure
* Request timeout
* HTTP 429 rate limiting
* Loading state
* Result reset
* XSS/input safety checks

## Roadmap

### Current

* Lightweight IP lookup MVP
* Vanilla JavaScript frontend
* IPstack integration
* Validation and error handling

### Future

* Laravel backend
* Server-side API key protection
* Request rate limiting
* Search history
* User accounts
* Usage limits
* Authentication
* Subscription system
* Advanced IP intelligence
* Analytics dashboard
* Production deployment

## License

This project is currently intended as an MVP and learning/open-source project.
