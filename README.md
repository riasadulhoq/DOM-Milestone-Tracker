# DOM Milestone Tracker

A simple web application built with vanilla JavaScript and DOM manipulation to track milestones and modules in a course or project.

## GitHub Repository

- **Repository Name**: DOM-Milestone-Tracker
- **Project Name**: Programming Hero Course Milestone Tracker

## Features

- Display milestones with expandable modules
- Mark milestones as completed/incomplete
- Dynamic sorting of completed and pending milestones
- Milestone details view with image and description
- Responsive design

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Font Awesome for icons

## Project Structure

```
├── index.html          # Main HTML file
├── css/
│   └── style.css       # Stylesheet
├── js/
│   ├── data.js         # Milestone data
│   └── main.js         # Main JavaScript logic
└── images/             # Image assets
```

## How to Run

1. Clone or download the project files.
2. Open `index.html` in a web browser.
3. The app will load the milestones from `js/data.js`.

## Functionality

- Click on a milestone title to expand/collapse its modules.
- Check the checkbox to mark a milestone as completed (moves to "Completed Milestone" section).
- Uncheck to move back to pending.
- Completed milestones are sorted by ID.

## Data Source

Milestone data is stored in `js/data.js` as a JSON object. Update this file to add or modify milestones and modules.

## Browser Support

Works in modern browsers that support ES6 features.

## License

This project is for educational purposes.
