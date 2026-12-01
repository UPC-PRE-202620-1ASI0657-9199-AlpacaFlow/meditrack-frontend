# MeditrackFrontend

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 20.3.3.

## Run with Docker (whole platform)

The web application is part of the Docker Compose of the `meditrack-platform` repository, together with
MySQL, the six microservices and the API Gateway:

```bash
cd meditrack-platform
docker compose up --build        # web: http://localhost:4200, API Gateway: http://localhost:8080
```

To build this local copy instead of the `main` branch on GitHub: `FRONTEND_CONTEXT=../meditrack-frontend docker compose up --build`.

## Development server

`ng serve` calls the API Gateway on `http://localhost:8080` (start the backend with Docker Compose first).



To start a local development server, run:

```bash
ng serve
```

Once the server is running, open your browser and navigate to `http://localhost:4200/`. The application will automatically reload whenever you modify any of the source files.

## Code scaffolding

Angular CLI includes powerful code scaffolding tools. To generate a new component, run:

```bash
ng generate component component-name
```

For a complete list of available schematics (such as `components`, `directives`, or `pipes`), run:

```bash
ng generate --help
```

## Building

To build the project run:

```bash
ng build
```

This will compile your project and store the build artifacts in the `dist/` directory. By default, the production build optimizes your application for performance and speed.

## Running unit tests

To execute unit tests with the [Karma](https://karma-runner.github.io) test runner, use the following command:

```bash
ng test
```

## Running end-to-end tests

For end-to-end (e2e) testing, run:

```bash
ng e2e
```

Angular CLI does not come with an end-to-end testing framework by default. You can choose one that suits your needs.

## Additional Resources

For more information on using the Angular CLI, including detailed command references, visit the [Angular CLI Overview and Command Reference](https://angular.dev/tools/cli) page.
