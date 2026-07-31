# Make a Wish App

A simple Angular 17 application for managing your wishes and dreams.

## Features

- Add wishes with title, description, and category
- Mark wishes as granted
- Delete wishes
- Persistent storage using localStorage
- Beautiful gradient UI design

## Categories

- Personal
- Career
- Travel
- Health
- Other

## Development

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

```bash
npm install
```

### Running the app

```bash
npm start
```

Navigate to `http://localhost:4200/`.

### Building

```bash
npm run build
```

## Project Structure

```
src/
├── app/
│   ├── components/
│   │   └── wish-list/
│   ├── models/
│   │   └── wish.model.ts
│   ├── services/
│   │   └── wish.service.ts
│   ├── app.component.ts
│   └── app.routes.ts
├── styles.css
├── main.ts
└── index.html
```

## License

MIT
