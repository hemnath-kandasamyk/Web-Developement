# Expense Tracker – Product Requirements Document (PRD)

**Project Name:** Expense Tracker  
**Document Version:** 1.0  
**Project Type:** Frontend Web Application  
**Status:** Development Ready  
**Primary Technologies:** HTML5, CSS3, Vanilla JavaScript  
**Storage:** Browser LocalStorage  
**Build Tool:** Vite

---

# 1. Project Overview

## 1.1 Introduction

Expense Tracker is a personal finance management web application that helps users record, organize, monitor, and analyze their daily income and expenses.

The application provides an intuitive dashboard where users can understand their financial activities through transaction records, category-based spending summaries, financial statistics, and interactive charts.

The primary objective is to build a complete frontend application using HTML, CSS, and Vanilla JavaScript without depending on frontend frameworks.

## 1.2 Problem Statement

Many people struggle to understand where their money goes every month.

Common problems include:

- Forgetting daily expenses.
- Difficulty tracking monthly spending.
- Lack of awareness about spending habits.
- Difficulty identifying unnecessary expenses.
- Maintaining financial records manually.
- No centralized view of income and expenses.

Users need a simple, accessible, and responsive application that allows them to record financial transactions and understand their spending patterns.

## 1.3 Proposed Solution

Develop a web-based Expense Tracker that allows users to:

1. Add income and expense transactions.
2. View all financial transactions.
3. Categorize transactions.
4. Edit and delete existing records.
5. Monitor total income and expenses.
6. Calculate available balance.
7. Analyze spending through charts.
8. Filter transactions by category, date, and type.
9. Persist financial records using LocalStorage.

---

# 2. Product Goals

## 2.1 Primary Goals

- Build a fully functional expense management application.
- Develop practical HTML, CSS, and JavaScript skills.
- Implement CRUD operations.
- Understand DOM manipulation.
- Practice JavaScript array and object operations.
- Learn browser-based data persistence.
- Create responsive layouts.
- Implement data visualization.
- Develop maintainable frontend architecture.

## 2.2 Learning Goals

The project should teach the following concepts:

| Technology | Concepts |
|---|---|
| HTML | Semantic elements, forms, input types, tables |
| CSS | Flexbox, Grid, positioning, responsive design, animations |
| JavaScript | Variables, functions, arrays, objects, DOM |
| Advanced JS | Modules, destructuring, map, filter, reduce |
| Browser APIs | LocalStorage, Date API |
| Data Visualization | Charts and dynamic data rendering |
| Development | Debugging, testing, Git, deployment |

---

# 3. Target Users

## 3.1 Primary Users

- College students.
- Working professionals.
- Freelancers.
- Individuals managing personal finances.
- People who want to understand their spending habits.

## 3.2 User Needs

Users should be able to:

- Record financial activities quickly.
- Understand their current financial position.
- Review previous transactions.
- Identify their largest spending categories.
- Monitor monthly expenses.

---

# 4. Technology Stack

## 4.1 Frontend

**HTML5**
- Semantic page structure.
- Forms and input fields.
- Tables and navigation.
- Accessible elements.

**CSS3**
- Responsive layouts.
- Flexbox and CSS Grid.
- CSS variables.
- Transitions and animations.
- Light and dark themes (optional).

**JavaScript (Vanilla JS)**
- DOM manipulation.
- Event handling.
- CRUD operations.
- Array methods.
- Data calculations.
- LocalStorage integration.
- Dynamic UI rendering.

## 4.2 Development Tools

- Visual Studio Code.
- Vite development server.
- Chrome Developer Tools.
- Git and GitHub.
- Chart.js for data visualization.

## 4.3 Storage

Browser LocalStorage will be used to store transactions.

No backend server or database is required for Version 1.0.

---

# 5. Functional Requirements

## FR-01: Dashboard

The dashboard is the main screen of the application.

It should display:

- Total balance.
- Total income.
- Total expenses.
- Number of transactions.
- Recent transactions.
- Monthly spending summary.
- Expense distribution chart.

### Expected Behavior

Whenever a transaction is added, updated, or deleted, the dashboard must automatically refresh its financial statistics.

### Calculation Rules

Total Income:

    Sum of all income transactions.

Total Expenses:

    Sum of all expense transactions.

Available Balance:

    Total Income - Total Expenses.

---

## FR-02: Add Transaction

Users must be able to add new income or expense records.

### Required Fields

| Field | Type | Required |
|---|---|---|
| Transaction Title | Text | Yes |
| Amount | Number | Yes |
| Transaction Type | Income / Expense | Yes |
| Category | Dropdown | Yes |
| Date | Date | Yes |
| Description | Text | No |

### Example Transaction

    Title: Grocery Shopping
    Amount: 1200
    Type: Expense
    Category: Food
    Date: 2026-12-12
    Description: Monthly grocery purchase

### Expected Behavior

1. User opens the Add Transaction form.
2. User enters transaction details.
3. Application validates the input.
4. Application creates a unique transaction ID.
5. Transaction is added to the transaction collection.
6. LocalStorage is updated.
7. Dashboard statistics are recalculated.
8. Transaction list is refreshed.

---

## FR-03: View Transactions

Users must be able to view all recorded transactions.

### Transaction Table

| Date | Title | Category | Type | Amount | Action |
|---|---|---|---|---|---|
| 12 Dec | Grocery | Food | Expense | ₹1,200 | Edit / Delete |
| 11 Dec | Salary | Salary | Income | ₹25,000 | Edit / Delete |
| 10 Dec | Transport | Travel | Expense | ₹500 | Edit / Delete |

### Expected Behavior

- Display transactions in descending date order.
- Show transaction type clearly.
- Format currency consistently.
- Display an empty state when there are no records.
- Support responsive layouts on mobile devices.

---

## FR-04: Edit Transaction

Users must be able to update an existing transaction.

### Expected Behavior

1. User clicks the Edit button.
2. Application retrieves the selected transaction.
3. Existing values populate the form.
4. User modifies the required fields.
5. Application validates the updated values.
6. Existing transaction is updated using its ID.
7. LocalStorage and dashboard are refreshed.

The application must update the existing record rather than create a duplicate.

---

## FR-05: Delete Transaction

Users must be able to delete unwanted transactions.

### Expected Behavior

1. User clicks Delete.
2. Application displays a confirmation dialog.
3. User confirms the deletion.
4. Transaction is removed from the collection.
5. LocalStorage is updated.
6. Dashboard statistics are recalculated.

If the user cancels, the transaction must remain unchanged.

---

## FR-06: Category Management

Transactions should be organized into categories.

### Income Categories

- Salary
- Freelancing
- Business
- Investment Returns
- Other Income

### Expense Categories

- Food
- Transportation
- Shopping
- Education
- Entertainment
- Healthcare
- Rent
- Utilities
- Travel
- Other Expenses

The available categories should depend on the selected transaction type.

---

## FR-07: Search Transactions

Users should be able to search transactions using:

- Transaction title.
- Category.
- Description.

Search results should update dynamically as users type.

If no matching transactions exist, display an appropriate empty state.

---

## FR-08: Filter Transactions

Users should be able to filter transactions using:

- Transaction type.
- Category.
- Date range.
- Month.
- Year.

Filters should be combinable.

Example:

    Type: Expense
    Category: Food
    Month: December

The application should display only transactions matching all active filters.

---

## FR-09: Sort Transactions

Users should be able to sort transactions by:

- Latest date.
- Oldest date.
- Highest amount.
- Lowest amount.
- Alphabetical title.

---

## FR-10: Financial Analytics

The application should provide visual financial insights.

### Required Charts

1. Income vs Expenses – Bar Chart.
2. Expense by Category – Doughnut Chart.
3. Monthly Expense Trend – Line Chart.

### Expected Behavior

Charts must update whenever transaction data changes.

Chart.js can be used for rendering visualizations.

---

## FR-11: LocalStorage Persistence

The application must preserve transaction records even after the browser is refreshed or closed.

### Storage Requirements

- Save transactions in LocalStorage.
- Retrieve transactions when the application starts.
- Update storage after CRUD operations.
- Handle missing or invalid stored data safely.

Suggested storage key:

    expense_tracker_transactions

The application should not lose existing records during normal navigation or refresh.

---

# 6. Non-Functional Requirements

## NFR-01: Performance

- Dashboard should render without unnecessary delays.
- Avoid unnecessary DOM updates.
- Use efficient array operations.
- Avoid repeatedly querying the same DOM elements.

## NFR-02: Responsiveness

The application must support:

- Desktop screens.
- Tablets.
- Mobile devices.

## NFR-03: Usability

- Simple navigation.
- Clear labels.
- Consistent UI elements.
- Helpful validation messages.
- Confirmation before destructive actions.

## NFR-04: Maintainability

- Separate HTML, CSS, and JavaScript files.
- Use modular JavaScript.
- Follow consistent naming conventions.
- Avoid unnecessary code duplication.

## NFR-05: Accessibility

- Semantic HTML.
- Keyboard-friendly navigation.
- Proper form labels.
- Sufficient color contrast.
- Accessible button names.

## NFR-06: Data Limitations

Version 1.0 uses browser LocalStorage.

Therefore:
- Data is stored only in the current browser's origin.
- Data is not synchronized between devices.
- Clearing browser storage may remove financial records.
- This is not a secure multi-user financial database.

---

# 7. User Interface Requirements

## 7.1 Application Layout

The application should have the following structure:

    ------------------------------------------------
    | Logo                  Search        Profile   |
    ------------------------------------------------
    |          |                                     |
    | Sidebar  |             Dashboard               |
    |          |                                     |
    | Dashboard|  Total Balance                      |
    |          |  Income       Expenses              |
    | Transactions                                    |
    | Analytics |  Income vs Expenses Chart           |
    | Settings  |                                     |
    |          |  Recent Transactions                |
    |          |                                     |
    ------------------------------------------------

## 7.2 Required Pages / Views

### Dashboard
- Financial summary cards.
- Income and expense chart.
- Recent transaction list.

### Transactions
- Complete transaction table.
- Search functionality.
- Filter and sort options.
- Add, edit, and delete actions.

### Analytics
- Category-wise spending.
- Monthly expense trends.
- Income versus expense comparison.

### Settings
- Currency preference (initially INR).
- Theme preference (optional).
- Clear all financial records with confirmation.

## 7.3 UI Design Guidelines

- Modern and clean interface.
- Consistent spacing.
- Reusable card components.
- Clear typography.
- Minimal visual clutter.
- Responsive navigation.
- Green for income and red for expenses, while maintaining accessible contrast.

---

# 8. Data Model

## 8.1 Transaction Object

Every transaction must follow this structure:

    {
      id: "txn_001",
      title: "Grocery Shopping",
      amount: 1200,
      type: "expense",
      category: "Food",
      date: "2026-12-12",
      description: "Monthly groceries",
      createdAt: "2026-12-12T10:00:00.000Z"
    }

## 8.2 Data Collection

Transactions will be maintained in a JavaScript array.

    const transactions = [
      {
        id: "txn_001",
        title: "Grocery Shopping",
        amount: 1200,
        type: "expense",
        category: "Food",
        date: "2026-12-12",
        description: "Monthly groceries"
      }
    ];

The array will act as the application's primary in-memory data collection.

LocalStorage will persist the data.

---

# 9. Application Architecture

The application should use a modular JavaScript structure.

## Suggested Folder Structure

    expense-tracker/
    |
    |-- index.html
    |-- package.json
    |-- README.md
    |-- PRD.md
    |
    |-- public/
    |   |-- assets/
    |
    |-- src/
    |   |
    |   |-- css/
    |   |   |-- style.css
    |   |   |-- responsive.css
    |   |
    |   |-- js/
    |       |
    |       |-- main.js
    |       |-- state.js
    |       |-- storage.js
    |       |-- transactions.js
    |       |-- dashboard.js
    |       |-- analytics.js
    |       |-- filters.js
    |       |-- validation.js
    |       |-- utils.js
    |
    |-- tests/
        |-- transaction-tests.md

### Module Responsibilities

**main.js**
- Application entry point.
- Initialize the application.
- Register application events.

**state.js**
- Maintain application state.
- Manage the current transaction collection.

**storage.js**
- Save data to LocalStorage.
- Retrieve persisted records.

**transactions.js**
- Add transactions.
- Edit transactions.
- Delete transactions.
- Retrieve transactions.

**dashboard.js**
- Calculate financial statistics.
- Render dashboard cards.
- Display recent transactions.

**analytics.js**
- Prepare chart datasets.
- Render financial charts.

**filters.js**
- Search transactions.
- Filter transactions.
- Sort transactions.

**validation.js**
- Validate transaction forms.
- Display validation errors.

**utils.js**
- Currency formatting.
- Date formatting.
- Unique ID generation.
- Reusable helper functions.

---

# 10. Business Rules

1. Transaction amount must be greater than zero.
2. Transaction title cannot be empty.
3. Transaction type must be either income or expense.
4. Every transaction must have a valid category.
5. Transaction date is mandatory.
6. Editing must preserve the transaction ID.
7. Deleting must require user confirmation.
8. Dashboard calculations must use the latest transaction collection.
9. Filters must not modify the original transaction collection.
10. Empty transaction collections must display zero financial totals.
11. Balance can be negative if total expenses exceed total income.
12. Currency should be formatted using Indian Rupee (INR) conventions initially.

---

# 11. Edge Cases and Error Handling

The application must handle the following scenarios:

| Scenario | Expected Result |
|---|---|
| Empty transaction list | Display empty state |
| Amount is zero | Show validation error |
| Negative amount | Reject input |
| Invalid date | Show validation error |
| Duplicate transaction titles | Allow them |
| Search with no results | Display no results message |
| Delete last transaction | Show empty state |
| Refresh browser | Restore saved records |
| Invalid LocalStorage JSON | Handle safely and inform user |
| Expenses exceed income | Display negative balance |
| Cancel deletion | Preserve transaction |
| Edit nonexistent ID | Show appropriate error |

---

# 12. Testing Requirements

The application should be tested manually and with JavaScript unit tests.

## Functional Testing

- Add an income transaction.
- Add an expense transaction.
- Edit an existing transaction.
- Delete a transaction.
- Search for a transaction.
- Filter by category.
- Sort by amount.
- Check dashboard calculations.
- Verify chart updates.
- Refresh the browser and verify persistence.

## Calculation Testing

Example:

    Income:
    Salary       = 25000
    Freelancing  = 5000

    Expenses:
    Food         = 2000
    Transport    = 1000
    Shopping     = 3000

Expected output:

    Total Income   = 30000
    Total Expenses = 6000
    Balance        = 24000

## UI Testing

- Desktop layout.
- Mobile layout.
- Tablet layout.
- Form validation messages.
- Navigation interactions.
- Modal behavior.
- Empty states.

---

# 13. Development Phases

## Phase 1 – Project Setup

- Create Vite project.
- Configure folder structure.
- Create HTML layout.
- Set up CSS variables.
- Build responsive navigation.

## Phase 2 – UI Development

- Create dashboard.
- Build summary cards.
- Design transaction form.
- Create transaction table.
- Implement responsive layouts.

## Phase 3 – JavaScript Fundamentals

- DOM manipulation.
- Event handling.
- Form submissions.
- Dynamic rendering.
- Array and object operations.

## Phase 4 – CRUD Implementation

- Add transaction.
- View transactions.
- Edit transaction.
- Delete transaction.

## Phase 5 – Browser Storage

- Implement LocalStorage.
- Restore data on page load.
- Persist changes after CRUD operations.
- Handle invalid stored data.

## Phase 6 – Advanced Features

- Search.
- Filtering.
- Sorting.
- Financial calculations.
- Charts and analytics.

## Phase 7 – Testing and Optimization

- Functional testing.
- Edge-case testing.
- Responsive testing.
- Performance improvements.
- Code refactoring.

## Phase 8 – Deployment

- Push source code to GitHub.
- Write project documentation.
- Deploy using GitHub Pages or Vercel.
- Test the production application.

---

# 14. Project Scope

## Version 1.0 – Must Have

- Dashboard.
- Add income and expense.
- View transactions.
- Edit transactions.
- Delete transactions.
- Category management.
- Search and filters.
- Sorting.
- Financial summary.
- Charts.
- LocalStorage persistence.
- Responsive design.

## Version 1.1 – Future Enhancements

- Monthly budget management.
- Spending limit alerts.
- CSV export.
- CSV import.
- Recurring transactions.
- Custom categories.
- Advanced analytics.
- Light and dark themes.

## Version 2.0 – Full-Stack Expansion

- User authentication.
- Backend API.
- Database integration.
- Cloud data synchronization.
- Multi-device access.
- Secure user-specific financial records.

---

# 15. Acceptance Criteria

The project will be considered successfully completed when:

- [ ] Users can add income and expense records.
- [ ] Users can view all transactions.
- [ ] Users can edit existing transactions.
- [ ] Users can delete transactions.
- [ ] Transaction validation works correctly.
- [ ] Dashboard totals are mathematically correct.
- [ ] Search works correctly.
- [ ] Multiple filters work together.
- [ ] Sorting works correctly.
- [ ] Charts display the correct financial information.
- [ ] LocalStorage preserves data after refresh.
- [ ] The application works on mobile and desktop.
- [ ] Empty states and error messages are implemented.
- [ ] The application is deployed successfully.
- [ ] Project documentation is available on GitHub.

---

# 16. Final Deliverables

The completed project must contain:

1. Responsive Expense Tracker web application.
2. Clean and modular HTML, CSS, and JavaScript code.
3. Functional CRUD operations.
4. LocalStorage integration.
5. Interactive financial dashboard.
6. Search, filtering, and sorting.
7. Financial analytics and charts.
8. Testing documentation.
9. GitHub repository.
10. Live deployment URL.
11. README.md with setup instructions and screenshots.

---

# 17. Product Success Definition

The project should demonstrate that the developer can independently design, implement, test, and deploy a responsive frontend application.

The primary success metric is not the number of features implemented.

It is the ability to understand how frontend components, application state, user interactions, browser APIs, and data rendering work together to create a complete application.

**End of Product Requirements Document.**