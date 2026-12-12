# Meal Planner Web Application

A university final-year **team project** exploring a meal-planning application for students and other users with limited ingredients, kitchen equipment, cooking experience or time.

My main contribution was on the **front end**: implementing the web pages and styling with HTML/CSS/JavaScript, collecting meal-search inputs and connecting the ingredient-search interaction to the team's Express API. I also used Git/GitHub with feature branches and pull requests to integrate work across the team.

## Application screenshots

The screenshots below show the implemented interface, including the account pages and the ingredient search page with returned meal cards.

### Sign-in and sign-up

<p align="center">
  <img src="docs/screenshots/sign-in.png" alt="Meal Planner sign-in page" width="48%">
  <img src="docs/screenshots/sign-up.png" alt="Meal Planner sign-up page" width="48%">
</p>

### Ingredient search and results

<p align="center">
  <img src="docs/screenshots/ingredient-search-page.png" alt="Meal Planner ingredient search page with filter requirements" width="48%">
  <img src="docs/screenshots/ingredient-search-results.png" alt="Meal Planner ingredient search form with example meal results" width="48%">
</p>
</p>

## Project overview

The application was designed around the idea that meal suggestions should account for what a user already has available, rather than assuming a fully equipped kitchen or advanced cooking skills.

The interface includes:
- A home page linking into the meal-finding flow.
- Sign-in and sign-up interface pages.
- An ingredients page with ingredient input, dietary requirement checkboxes, equipment selection and cooking-skill options.
- A JavaScript search interaction that sends the ingredient search term to the backend and renders returned meal data.

**Design-stage wireframe**

The image below is an early user-flow design, not a screenshot of the finished application.

![Meal Planner UI wireframes](docs/ui-wireframes.png)

## My contribution

- Built and styled front-end pages using HTML and CSS.
- Added JavaScript event handling to collect ingredient, equipment, dietary and skill-level selections.
- Added a Fetch API request for ingredient-based search and rendered returned meal data into result cards.
- Collaborated with teammates on source-control workflows, using branches and pull requests to integrate changes.

The project was developed collaboratively. The repository includes the submitted team's front-end and backend source for context; it should not be read as a claim that every part of the code was written by me.

## Technology

- **Front end:** HTML, CSS, JavaScript, Fetch API
- **Back end:** Node.js, Express
- **Database:** MySQL / `mysql2`
- **Other:** Git, GitHub, npm

## Repository structure

```text
.
├── Backend/
│   └── Connectors/
│       ├── ExpressBackend.js
│       ├── DB_Connector.js
│       ├── Query_Dtry.js
│       ├── Query_Equip.js
│       ├── Query_Ingredients.js
│       ├── Query_Meals.js
│       └── Query_User.js
├── Frontend/
│   └── Application/
│       ├── index.html
│       ├── css/
│       ├── js/
│       └── pages/
├── .env.example
├── package.json
└── package-lock.json
```

## Running the front end

Open `Frontend/Application/index.html` in a browser, or serve that folder with a local development server such as the VS Code Live Server extension.

## Running the API

The backend expects a **separately configured MySQL database**. Database connection details are configured locally rather than included in the repository.

Requirements: Node.js 20.6 or newer and MySQL.

1. Install dependencies:

   ```bash
   npm ci
   ```

2. Copy `.env.example` to `.env` and fill in your own local database details. Do not commit `.env`.

3. Create the database and tables expected by the query modules. The original submission included a database export document, but it was not a clean, reusable SQL schema and seed-data file, so database setup needs to be completed separately.

4. Start the API:

   ```bash
   npm start
   ```

The API listens on port `3000` by default (or the value set in `PORT`).

## API routes in the submitted code

| Method | Route | Purpose |
|---|---|---|
| `GET` | `/api/DtryReqy` | Retrieve dietary requirements. |
| `POST` | `/api/DtryReqy` | Insert a dietary requirement. |
| `GET` | `/api/Equip` | Retrieve equipment values. |
| `POST` | `/api/Equip` | Insert equipment. |
| `GET` | `/api/Ing` | Retrieve ingredients. |
| `POST` | `/api/Ing` | Insert an ingredient. |
| `GET` | `/api/Search?q=...` | Search recipes by title. |
| `GET` | `/api/Search?q=...&mode=ingredient` | Search recipes by ingredient. |
| `POST` | `/api/Users` | User creation endpoint. |
| `POST` | `/api/login` | Login endpoint. |

## Implementation overview

The current application brings together the front-end meal-search experience and the team's Express API.

- The sign-in and sign-up pages provide the user interface and navigation for the account flow.
- The ingredients page collects ingredient, dietary, equipment and skill-level inputs. The current API search request uses the ingredient term; the additional preferences are presented in the interface but are not yet included in the search request.
- The backend includes user-related routes alongside the ingredient and recipe search routes. The account functionality is not a complete authentication flow.

## Security and configuration

- Database connection settings are read from the `DB_HOST`, `DB_USER`, `DB_PASSWORD` and `DB_NAME` environment variables.
- The repository includes `.env.example` as a configuration template. Add your own local values in `.env` and keep that file private.
- University-hosted database credentials and other environment-specific settings are not included in this repository.

## Credits

Developed collaboratively as a final-year Computer Science project at the University of Kent. My primary contribution focused on front-end development and integration with the backend API.
