# Opportunity Hub – Component Tree

## Component Structure

```text
Opportunity Hub
│
├── App
│   │
│   ├── Header
│   │   └── Project Title
│   │
│   ├── Search and Filter
│   │   ├── Search Input
│   │   └── Category Filter
│   │
│   ├── Available Opportunities
│   │   └── Opportunity Card
│   │       ├── Opportunity Title
│   │       ├── Category
│   │       ├── Duration
│   │       ├── View Details Button
│   │       └── Save Button
│   │
│   ├── Opportunity Details
│   │   ├── Description
│   │   ├── Category
│   │   ├── Mode
│   │   └── Duration
│   │
│   └── My Saved Opportunities
│
└── LocalStorage
    └── Saved Opportunity Data
```

## Component Description

- **App:** Main component that manages the application.
- **Header:** Displays the project title and introduction.
- **Search:** Helps users search for opportunities.
- **Category Filter:** Filters opportunities based on category.
- **Opportunity Card:** Displays each opportunity.
- **Opportunity Details:** Shows complete information about a selected opportunity.
- **Save Button:** Saves or removes an opportunity.
- **My Saved Opportunities:** Displays saved opportunities.
- **LocalStorage:** Stores saved opportunities even after refreshing the page.

## Conclusion

The component structure makes the application simple, organized, and easy to maintain.