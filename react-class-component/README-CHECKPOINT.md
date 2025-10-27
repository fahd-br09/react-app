# React Class Component Checkpoint

This project demonstrates a React class-based component with state management and lifecycle methods.

## Features Implemented

✅ **Class-based Component**: Transformed App.js from functional to class component
✅ **State Management**: Implemented state with:
  - `person` object containing fullName, bio, imgSrc, profession
  - `shows` boolean to toggle profile visibility
  - `timeInterval` to track time since component mounted

✅ **Toggle Functionality**: Button that toggles the profile visibility
✅ **Component Lifecycle**: Uses `componentDidMount()` and `componentWillUnmount()`
✅ **Timer Implementation**: Uses `setInterval()` to track time since mount

## How to Run

```bash
cd react-class-component
npm start
```

The application will open at http://localhost:3000

## Component Structure

- **Constructor**: Initializes state with person data and timer
- **componentDidMount()**: Starts the interval timer
- **componentWillUnmount()**: Cleans up the interval
- **toggleShow()**: Method to toggle profile visibility
- **formatTime()**: Helper method to format seconds into readable time
- **render()**: Renders the UI with conditional profile display

## State Structure

```javascript
state = {
  person: {
    fullName: 'John Doe',
    bio: 'Full-stack developer...',
    imgSrc: 'placeholder-image-url',
    profession: 'Software Developer'
  },
  shows: false,
  timeInterval: 0
}
```