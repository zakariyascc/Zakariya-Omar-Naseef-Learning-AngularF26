# ZakariyaOmarNaseefLearningAngularF26

This project was generated using [Angular CLI](https://github.com/angular/angular-cli) version 22.1.8.

## Development server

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

To execute unit tests with the [Vitest](https://vitest.dev/) test runner, use the following command:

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

## OpenWeather Api 

```bash
API Name : OpenWeather 
Documentation : https://openweathermap.org/current
Example Request URL : 
https://api.openweathermap.org/data/2.5/weather?q=Windsor&units=metric&appid=APP_KEY

I use OpenWeather api to get current weather data. I used the HttpClient and 
obserable to get jesson data and manupulate as i need to show data on the site. 

Add, Edit, delete working. Its working because i am saving the weather data locally. 
```
```bash
<img height="200" src="../images/Before.png" width="300"/>
initital total before shows 338.72kB and application build generation completed 4.463 second.
<img height="200" src="../images/After.png" width="300"/>
Initial total after shows 290.69Kb and the applicaton build generation completed 3.806 second.
````
```bash
Lifecycle
1. When i try to use the this.id() in the constructor i get an error message becasue the id is not there.
2. It shows anguler destroy a component if it is moving to anoter component.

```
```bash
Angular Material
HEX colour : #001525
I think it will look good

Component used: 
Slide Toggle (mat-slide-toggle) -> weather-detail.html
Card (mat-card, mat-card-header, mat-card-title, mat-card-subtitle) -> weather-list-item.html
Expention Panel (mat-accordion, mat-expansion-panel, mat-expansion-panel-header, mat-panel-title, mat-panel-description) -> weather-list-item.html
Button (matButton) -> weather-list-item.html
Progress Spinner (mat-spinner)->app.html
![Screenshot 2026-12-09 at 1.30.37 AM.png](../../../Desktop/Screenshot%202026-12-09%20at%201.30.37%E2%80%AFAM.png)
![Screenshot 2026-12-09 at 1.30.37 AM.png](../../../Desktop/Screenshot%202026-12-09%20at%201.30.37%E2%80%AFAM.png)
```
