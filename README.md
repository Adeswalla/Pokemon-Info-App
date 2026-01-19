# Pokemon Search App

A modern web application built with **Next.js** and **React** that allows users to search for and display detailed information about Pokémon using the PokéAPI.

## 🚀 Features

- **Real-time Pokémon Search**: Search by Pokémon name to instantly retrieve data
- **Detailed Information Display**: View height, weight, types, and signature moves
- **Pokémon Image**: Display the official front-facing sprite image
- **Error Handling**: User-friendly error messages for invalid searches
- **Loading States**: Visual feedback during data fetching
- **Responsive Design**: Built with Tailwind CSS for modern, mobile-friendly styling
- **Type-Safe**: Full TypeScript support for reliability

## 📋 Project Structure

```
my-app/
├── app/
│   ├── page.tsx                 # Main search page
│   ├── layout.tsx               # Root layout component
│   ├── globals.css              # Global styles
│   ├── components/
│   │   ├── SearchBar.tsx        # Search input component
│   │   ├── PokemonCard.tsx      # Pokémon display card
│   │   ├── Loading.tsx          # Loading indicator
│   │   └── StatsBar.tsx         # Stats display component
│   └── utils/
│       └── fetchPokemon.ts      # PokéAPI fetch utility
├── public/                       # Static assets
├── package.json
├── tsconfig.json
├── next.config.ts
└── tailwind.config.ts
```

## 🛠️ Tech Stack

- **Framework**: Next.js 16.0.3
- **UI Library**: React 19.2.0
- **Styling**: Tailwind CSS 4
- **Language**: TypeScript 5
- **API**: PokéAPI v2 (free, no auth required)

## 📦 Installation

1. **Clone or navigate to the project**:
```bash
cd my-app
```

2. **Install dependencies**:
```bash
pnpm install
```

## 🚀 Getting Started

### Development Mode
Run the development server:
```bash
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build
Build for production:
```bash
pnpm build
pnpm start
```

### Linting
Check code quality:
```bash
pnpm lint
```

## 💻 How It Works

1. **User enters a Pokémon name** in the SearchBar component
2. **`fetchPokemon()` function** makes a request to PokéAPI:
   ```
   https://pokeapi.co/api/v2/pokemon/{name}
   ```
3. **Data is parsed and displayed** including:
   - Pokémon sprite image
   - Name (capitalized)
   - Height and weight stats
   - Types (with blue styling)
   - First 5 moves (with purple styling)

4. **Error handling** displays helpful messages if the Pokémon isn't found

## 📡 API Reference

This project uses the **PokéAPI v2** (free REST API):

**Endpoint**: `https://pokeapi.co/api/v2/pokemon/{name_or_id}`

**Response includes**:
- `name`: Pokémon name
- `height`: Height in decimeters
- `weight`: Weight in hectograms
- `sprites.front_default`: Official image URL
- `types`: Array of type objects with slot and type info
- `moves`: Array of move objects

## 🎨 Styling

The app uses **Tailwind CSS** with custom styling:
- **Types**: Blue accent text (`text-blue-600`)
- **Moves**: Purple accent text (`text-purple-600`)
- **Layout**: Centered, responsive design
- **Footer**: Copyright attribution (2026)

## 🔍 Component Overview

### `SearchBar.tsx`
Input component for Pokémon search queries. Props:
- `value`: Current search query
- `onChange`: Callback for input changes
- `onSearch`: Callback to trigger search

### `page.tsx`
Main page component handling:
- State management for pokemon data, loading, errors
- API call orchestration
- Conditional rendering of results

### `fetchPokemon.ts`
Utility function that:
- Accepts a Pokémon name
- Returns parsed JSON from PokéAPI
- Handles errors gracefully

## 🐛 Troubleshooting

**"Pokémon not found" error**:
- Check spelling (case-insensitive search works)
- Try searching by Pokémon ID (1-1025+)

**Images not loading**:
- Verify internet connection
- Check if PokéAPI is accessible

**Build errors**:
- Run `pnpm install` to ensure all dependencies are installed
- Clear `.next` folder and rebuild: `rm -rf .next && pnpm build`

## 📝 License

Copyright © 2026 Swalla. All rights reserved.

## 🤝 Contributing

Contributions welcome! Feel free to submit issues or pull requests.

## 🔗 Resources

- [PokéAPI Documentation](https://pokeapi.co/docs/v2)
- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com)
- [TypeScript](https://www.typescriptlang.org)
