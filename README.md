# QuoteBox API

A small Express and TypeScript API that stores quotes in memory. It includes input validation, configuration checks, and API requests saved in Bruno.

## Setup

### Requirements
- Node.js 20.6 or later
- npm
- Bruno API client

### Install

Clone the repository and enter the project folder:

```bash
git clone https://github.com/apuroopsainath-source/quotebox-api-starter.git
cd quotebox-api-starter
npm ci
```

Create a `.env` file in the project root, next to `package.json`:

```dotenv
PORT=3000
```

Do not commit `.env`. It is excluded through `.gitignore`.

### Run the API

```bash
npm run dev
```

The API runs at:

`http://localhost:3000`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Checks whether the API is running. |
| GET | `/quotes` | Returns all saved quotes. |
| POST | `/quotes` | Creates a quote. |

### Health check

`GET /health`

Response: `200 OK`

```json
{
  "status": "ok"
}
```

### Read quotes

`GET /quotes`

Response: `200 OK`

Returns an array of saved quotes. It is initially empty.

### Create a quote

`POST /quotes`

Request body:

```json
{
  "text": " Keep going "
}
```

Response: `201 Created`

```json
{
  "id": 1,
  "text": "Keep going"
}
```

The API trims whitespace before saving the quote.

### Invalid quote

If the text is missing, is not a string, or contains only whitespace, the API returns `400 Bad Request`.

```json
{
  "error": "text must be a non-empty string"
}
```

Invalid quotes are not saved.

### Unknown route

Unknown routes return `404 Not Found`.

```json
{
  "error": "Route not found"
}
```

## Configuration

The application reads the port from `.env`.

The configuration checks that:
- `PORT` is provided and not blank.
- `PORT` is a whole number.
- `PORT` is between 1 and 65535.

## Project Structure

| Path | Purpose |
|---|---|
| `src/index.ts` | Loads configuration and starts the server. |
| `src/app.ts` | Defines the Express application and API routes. |
| `src/config.ts` | Validates the port configuration. |
| `src/types.ts` | Defines the Quote type. |
| `requests/QuoteBox/` | Contains the Bruno API collection. |
| `.env.example` | Example environment configuration. |

## Available Scripts

```bash
npm run dev
npm run typecheck
npm run build
```

- `dev` starts the development server.
- `typecheck` checks TypeScript without generating files.
- `build` compiles the TypeScript project into `dist/`.

## Bruno API Tests

The Bruno collection is saved in:

`requests/QuoteBox/`

Open Bruno, choose **Open Collection**, and select the `requests/QuoteBox` folder.

The collection contains requests to test:
- Health check
- Reading quotes
- Creating a quote
- Missing quote text
- Unknown routes
- Health check verification

The requests were tested against the running local API. Successful responses and expected error responses were checked.

## AI Review Note

- **What I asked AI to draft:** Help with the Express API routes, configuration validation, and README documentation.
- **How I checked it:** Ran the TypeScript typecheck and build commands, started the API, and tested the endpoints using PowerShell and Bruno.
- **What I changed, or kept and why:** Kept the input validation, quote trimming, status codes, and error responses after checking that they worked as expected.

## Pull Request

Push the `build-quotebox` branch to your fork and open a pull request with:
- Base repository: your fork
- Base branch: `main`
- Compare branch: `build-quotebox`

Leave the pull request open for review.