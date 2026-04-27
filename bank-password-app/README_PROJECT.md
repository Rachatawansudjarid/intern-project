# Bank Password Management System

A professional Angular web application for managing bank password credentials. This is a single-page application built with Angular 19 featuring a form for adding new bank passwords and a data table with pagination.

## Features

✅ **Form Component**
- Bank Code selection dropdown
- Username input field
- Password1 field (required)
- Password2 field (optional)
- Expiry Date picker
- Next Expiry Date picker
- Form validation
- Reset and Submit buttons

✅ **Table Component**
- Display bank password records in a clean table format
- Shows: Bank Code, Created Date, Expiry Date, Next Expiry Date
- Pagination controls with page navigation
- Page size selector (10, 20, 50 records per page)
- Total records counter
- Hover effects on table rows

✅ **Design Features**
- Professional blue color scheme (#1976d2)
- Responsive layout
- Clean, modern UI
- Mobile-friendly design
- Form and table layout matching the provided design

## Project Structure

```
bank-password-app/
├── src/
│   ├── app/
│   │   ├── models/
│   │   │   └── bank-password.model.ts      # Data interfaces
│   │   ├── bank-password.service.ts         # Service with mock data
│   │   ├── bank-password-form/
│   │   │   ├── bank-password-form.component.ts
│   │   │   ├── bank-password-form.component.html
│   │   │   └── bank-password-form.component.scss
│   │   ├── bank-password-table/
│   │   │   ├── bank-password-table.component.ts
│   │   │   ├── bank-password-table.component.html
│   │   │   └── bank-password-table.component.scss
│   │   ├── app.component.ts
│   │   ├── app.component.html
│   │   └── app.component.scss
│   ├── styles.scss                         # Global styles
│   ├── index.html
│   └── main.ts
├── angular.json
├── package.json
└── tsconfig.json
```

## Installation & Setup

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Angular CLI 19+

### Steps

1. Navigate to the project directory:
```bash
cd bank-password-app
```

2. Install dependencies (if not already done):
```bash
npm install
```

3. Start the development server:
```bash
ng serve
# or
npm start
```

4. Open your browser and navigate to:
```
http://localhost:4200
```

## Development Commands

### Start Development Server
```bash
ng serve
# or
npm start
```

### Build for Production
```bash
ng build --configuration production
# or
npm run build
```

### Run Tests
```bash
ng test
```

### Run Linting
```bash
ng lint
```

## Key Components

### 1. **BankPasswordFormComponent**
Handles user input for adding new bank passwords
- Reactive Forms with validation
- Dropdown for bank code selection
- Date input fields
- Form reset and submit functionality

### 2. **BankPasswordTableComponent**
Displays bank password records in a paginated table
- Pagination with page size control
- Dynamic page number generation
- Responsive table layout
- Mock data for demonstration

### 3. **BankPasswordService**
Manages data operations
- Mock data storage
- Pagination logic
- Bank code list provider
- Observable-based data delivery

## Data Model

```typescript
interface BankPassword {
  id?: number;
  bankCode: string;
  username: string;
  password1: string;
  password2?: string;
  createdDate: string;
  expiryDate: string;
  nextExpiryDate: string;
}
```

## Mock Data

The application includes 10 sample bank password records for demonstration:
- BAY, BBL, KBANK, SCB, SCB 607, SCB 779, KXP, TTB, KTB, UOB

## Styling

The application uses SCSS for styling with:
- Color scheme: Professional blue (#1976d2)
- Responsive design for mobile, tablet, and desktop
- Hover effects and transitions
- Clean typography and spacing

## Features for Production

To enhance this for production use:

1. **Authentication**: Add user authentication and authorization
2. **API Integration**: Replace mock data with real API calls
3. **Password Security**: Implement proper password encryption/hashing
4. **Validation**: Add more comprehensive form validation
5. **Error Handling**: Implement global error handling
6. **State Management**: Consider using NgRx or Akita for state management
7. **Testing**: Add comprehensive unit and e2e tests
8. **Logging**: Implement application logging
9. **Security**: Add CSRF protection and other security measures

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is provided as-is for your company's use.

## Support

For issues or questions, please contact your development team.
