# Apple Market Analytics Dashboard

A React-based analytics dashboard for tracking Apple product market prices, seller activity, price dynamics, and promotional conditions.

## Project Goal

The goal of this project is to build a clean, scalable, and portfolio-ready frontend application based on real market analytics data collected by a custom parser.

The dashboard will visualize:

- product price history

- seller price changes

- market gaps

- RRP comparison

- promo conditions

- daily market summaries

## Tech Stack

- React

- Vite

- JavaScript

- CSS Modules

- Feature-Sliced Design architecture

- Custom CSS without UI frameworks

## Design Principles

- Minimal Apple-inspired interface

- 2-3 main colors

- soft gradients

- glass-style UI elements

- large border radius

- light shadows

- smooth animations

- no unnecessary icons

- no Bootstrap, Tailwind, MUI, Chakra, or Ant Design

## Architecture

The project follows Feature-Sliced Design principles.

````

src/

  app/

  pages/

    loginPage/

    dashboardPage/

    productPage/

  widgets/

    sidebar/

    topBar/

    priceChart/

    marketSummary/

    promoOverview/

  features/

    auth/

    productFilter/

    dateRangeFilter/

  entities/

    product/

    seller/

    price/

    promo/

  shared/

    ui/

    api/

    lib/

    config/

    ```
````
