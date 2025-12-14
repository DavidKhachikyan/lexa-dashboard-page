# Lexa Dashboard

Modern, responsive admin dashboard built with React 18, Vite, and Tailwind CSS. Features comprehensive theme customization, interactive charts, and optimized component architecture.

## ✨ Features

### Core Features

- ✅ **React 18** with Vite for blazing fast development
- ✅ **Tailwind CSS** for utility-first styling
- ✅ **Dark/Light Theme** with smooth transitions
- ✅ **Fully Responsive** design with mobile navigation
- ✅ **Interactive Charts** powered by Recharts
- ✅ **Theme Customization** - Multiple color schemes and layout options

### Dashboard Components

- 📊 **Analytics Cards** - Revenue, orders, and statistics tracking
- 📈 **Multiple Chart Types** - Area, Bar, Pie/Donut charts
- 📋 **Data Tables** - Latest orders and transactions
- 📬 **Inbox Component** - Message center
- 🔔 **Activity Feed** - Recent activity timeline
- 🔍 **Search & Notifications** - Full-featured header with dropdowns

### Optimized Architecture

- 🎯 **Reusable Common Components** - Card, Avatar, Button, StatusBadge, Table
- 📦 **Modular Chart Components** - ChartContainer, ChartStats
- 📝 **JSDoc Documentation** - Comprehensive comments on all common components
- ♻️ **DRY Principles** - Reduced code duplication by ~200+ lines

## 🚀 Installation

```bash
npm install
```

## 💻 Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🏗️ Build

```bash
npm run build
```

## 👀 Preview Production Build

```bash
npm run preview
```

## 📁 Project Structure

```
src/
├── components/
│   ├── common/           # Reusable UI components
│   │   ├── Avatar.jsx    # Avatar component with multiple sizes
│   │   ├── Button.jsx    # Multi-variant button component
│   │   ├── Card.jsx      # Universal card container
│   │   ├── ChartContainer.jsx  # Chart wrapper component
│   │   ├── ChartStats.jsx      # Chart statistics display
│   │   ├── StatusBadge.jsx     # Status indicators (pill/dot)
│   │   └── Table.jsx     # Compound table components
│   ├── Dashboard.jsx     # Main dashboard page
│   ├── Header.jsx        # Top navigation bar
│   ├── Navbar.jsx        # Sidebar navigation
│   ├── Footer.jsx        # Footer component
│   ├── StatCard.jsx      # Statistics card
│   ├── EmailSentChart.jsx        # Area chart
│   ├── YearlySalesChart.jsx      # Simple bar chart
│   ├── MonthlyEarnings.jsx       # Pie/Donut chart
│   ├── MonthlyEarningsBar.jsx    # Stacked bar chart
│   ├── LatestOrders.jsx          # Orders table
│   ├── LatestTransactions.jsx    # Transactions table
│   ├── Inbox.jsx                 # Message inbox
│   ├── RecentActivity.jsx        # Activity timeline
│   └── ...more components
├── pages/              # Page components
│   └── Dashboard.jsx   # Dashboard page layout
├── context/            # React Context
│   └── ThemeContext.jsx  # Theme state management
├── data/               # Mock data
│   └── mockData.js     # Sample data for components
├── hooks/              # Custom hooks
│   └── useMediaQuery.js  # Responsive breakpoint hook
├── App.jsx             # Main app component
├── main.jsx            # Application entry point
└── index.css           # Global styles

```

## 🎨 Theme Customization

The dashboard supports extensive theme customization:

- **Theme Modes**: Light & Dark
- **Color Schemes**: Multiple preset color themes
- **Layout Options**: Fluid & Boxed layouts
- **Sidebar Modes**: Collapsed & Expanded
- **Topbar Themes**: Multiple color variations

Access theme settings via the settings icon in the header.

## 🛠️ Technologies Used

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Recharts** - Chart library
- **Lucide React** - Icon library
- **React Context API** - State management

## 📦 Common Components

All common components are fully documented with JSDoc comments and support dark mode:

### `<Card />` - Universal card container

- Props: `title`, `children`, `className`, `headerClassName`, `titleClassName`, `contentClassName`

### `<Avatar />` - User avatar component

- Sizes: `sm`, `md`, `lg`, `xl`
- Props: `src`, `alt`, `size`, `className`

### `<Button />` - Multi-variant button

- Variants: `primary`, `secondary`, `outline`
- Sizes: `sm`, `md`, `lg`

### `<StatusBadge />` - Status indicator

- Variants: `pill`, `dot`
- Colors: `green`, `yellow`, `red`, `cyan`, `blue`

### `<Table />` - Compound table components

- Usage: `<Table>`, `<Table.Row>`, `<Table.Cell>`

## 📊 Chart Components

- **EmailSentChart** - Multi-area chart with gradients
- **YearlySalesChart** - Compact bar chart
- **MonthlyEarnings** - Interactive donut chart with hover effects
- **MonthlyEarningsBar** - Stacked bar chart with responsive sizing

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Import your GitHub repository
4. Vercel will auto-detect Vite configuration
5. Click "Deploy"

### Build Settings (Auto-detected)

- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

## 📝 License

MIT

## 👨‍💻 Author

Built with ❤️ using React + Vite + Tailwind CSS
