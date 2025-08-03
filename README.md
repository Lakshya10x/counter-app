# 🧮 React Counter App

A simple and elegant counter application built with **React JS** to demonstrate the fundamentals of component communication, state management using `useState`, and `PropTypes` for prop validation.

## 🔧 Features

- Increment and decrement counter using buttons with step values: **1**, **2**, and **5**
- Reset button to reset the counter to **zero**
- Prevents the counter from going negative
- Uses **functional updates** to avoid stale state issues
- Custom `PropTypes` validator to restrict the counter step value (`by`) to less than 10

## 📁 Project Structure

```
/src
 ├── Counter.js             # Parent component - owns the main count state
 ├── CounterButton.js       # Child component - handles button UI
 ├── Counter.css            # Optional: Add styling for counter & buttons
 └── App.js                 # Renders <Counter /> as root component
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16+ recommended)
- npm or yarn

### Installation

1. Clone the repository:

   ```bash
   git clone https://github.com/your-username/react-counter-app.git
   cd react-counter-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the app:

   ```bash
   npm start
   ```

   Your app will run on [http://localhost:3000](http://localhost:3000)

## 📸 Preview

![React Counter App Screenshot](https://your-image-link.com/preview.png)

## 🧪 Technologies Used

- React (Functional Components)
- useState Hook
- PropTypes (including custom validator)
- Basic CSS for styling

## 📚 Learning Objectives

- Understand how to manage shared state between parent and child components
- Implement communication via props and callbacks
- Use prop-type checking with custom validation
- Apply clean UI design practices

## 🙌 Contribution

Pull requests are welcome. For major changes, please open an issue first to discuss what you would like to change.

## 📄 License

[MIT](LICENSE)

---
