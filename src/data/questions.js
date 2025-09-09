export const sampleQuestions = [
  {
    id: 1,
    question: "What is the primary purpose of React?",
    options: [
      "To style web pages",
      "To manage databases",
      "To build user interfaces",
      "To handle server-side logic"
    ],
    correctAnswer: 2, // "To build user interfaces"
    explanation: "React is a JavaScript library mainly used for building user interfaces, especially for single-page applications."
  },
  {
    id: 2,
    question: "Which hook is used to manage state in a functional component?",
    options: [
      "useEffect",
      "useState",
      "useContext",
      "useReducer"
    ],
    correctAnswer: 1, // "useState"
    explanation: "The useState hook allows you to add state to functional components in React."
  },
  {
    id: 3,
    question: "What does JSX stand for?",
    options: [
      "JavaScript XML",
      "Java Syntax Extension",
      "JavaScript Extension",
      "JavaScript Xtra"
    ],
    correctAnswer: 0, // "JavaScript XML"
    explanation: "JSX stands for JavaScript XML and allows you to write HTML-like syntax in your JavaScript code."
  },
  {
    id: 4,
    question: "Which method is used to render React elements to the DOM?",
    options: [
      "renderComponent",
      "ReactDOM.render",
      "displayElement",
      "showComponent"
    ],
    correctAnswer: 1, // "ReactDOM.render"
    explanation: "ReactDOM.render is used to render React elements into the DOM."
  },
  {
    id: 5,
    question: "Which lifecycle method is called after a component is rendered for the first time?",
    options: [
      "componentDidMount",
      "componentWillUnmount",
      "componentDidUpdate",
      "shouldComponentUpdate"
    ],
    correctAnswer: 0, // "componentDidMount"
    explanation: "componentDidMount is invoked once, immediately after the initial rendering occurs."
  },
  {
    id: 6,
    question: "How do you pass data from parent to child component in React?",
    options: [
      "Using props",
      "Using state",
      "Using context",
      "Using hooks"
    ],
    correctAnswer: 0, // "Using props"
    explanation: "Props are used to pass data from parent to child components in React."
  },
  {
    id: 7,
    question: "Which hook is used to perform side effects in functional components?",
    options: [
      "useState",
      "useEffect",
      "useRef",
      "useMemo"
    ],
    correctAnswer: 1, // "useEffect"
    explanation: "useEffect is used to perform side effects such as data fetching, subscriptions, or manually changing the DOM."
  },
  {
    id: 8,
    question: "What is the virtual DOM in React?",
    options: [
      "A copy of the real DOM kept in memory",
      "A database for React components",
      "A server-side rendering technique",
      "A CSS styling method"
    ],
    correctAnswer: 0, // "A copy of the real DOM kept in memory"
    explanation: "The virtual DOM is a lightweight copy of the real DOM that React uses to optimize updates and rendering."
  }
];
sampleQuestions.push(
  {
    id: 9,
    question: "Which of the following is NOT a feature of Redux?",
    options: [
      "Centralized state management",
      "Middleware support",
      "Automatic UI rendering",
      "Time-travel debugging"
    ],
    correctAnswer: 2,
    explanation: "Redux does not handle UI rendering; it manages state. UI rendering is handled by libraries like React."
  },
  {
    id: 10,
    question: "What is the purpose of the 'key' prop in React lists?",
    options: [
      "To style list items",
      "To uniquely identify elements",
      "To bind event handlers",
      "To optimize API calls"
    ],
    correctAnswer: 1,
    explanation: "The 'key' prop helps React identify which items have changed, are added, or are removed."
  },
  {
    id: 11,
    question: "Which hook would you use to access the Redux store state in a React component?",
    options: [
      "useSelector",
      "useState",
      "useEffect",
      "useDispatch"
    ],
    correctAnswer: 0,
    explanation: "useSelector is used to extract data from the Redux store state."
  },
  {
    id: 12,
    question: "What does the 'dispatch' function do in Redux?",
    options: [
      "Fetches data from an API",
      "Updates the Redux store by sending actions",
      "Renders React components",
      "Initializes the Redux store"
    ],
    correctAnswer: 1,
    explanation: "dispatch sends actions to the Redux store to update the state."
  },
  {
    id: 13,
    question: "Which method is used to combine multiple reducers in Redux?",
    options: [
      "combineReducers",
      "mergeReducers",
      "joinReducers",
      "composeReducers"
    ],
    correctAnswer: 0,
    explanation: "combineReducers is used to combine multiple reducers into a single root reducer."
  },
  {
    id: 14,
    question: "What is the default behavior of useEffect if no dependency array is provided?",
    options: [
      "Runs only once after mount",
      "Runs on every render",
      "Never runs",
      "Runs only on unmount"
    ],
    correctAnswer: 1,
    explanation: "Without a dependency array, useEffect runs after every render."
  },
  {
    id: 15,
    question: "Which of the following is NOT a valid React hook?",
    options: [
      "useState",
      "useEffect",
      "useFetch",
      "useRef"
    ],
    correctAnswer: 2,
    explanation: "useFetch is not a built-in React hook."
  },
  {
    id: 16,
    question: "What does the Redux 'store' hold?",
    options: [
      "Actions",
      "Reducers",
      "State",
      "Components"
    ],
    correctAnswer: 2,
    explanation: "The Redux store holds the application's state."
  },
  {
    id: 17,
    question: "Which hook is used to dispatch actions to the Redux store?",
    options: [
      "useSelector",
      "useDispatch",
      "useEffect",
      "useState"
    ],
    correctAnswer: 1,
    explanation: "useDispatch returns a reference to the dispatch function from the Redux store."
  },
  {
    id: 18,
    question: "What is the main advantage of using Redux Toolkit?",
    options: [
      "It replaces React",
      "It simplifies Redux setup and reduces boilerplate",
      "It adds new lifecycle methods",
      "It improves CSS styling"
    ],
    correctAnswer: 1,
    explanation: "Redux Toolkit simplifies Redux configuration and reduces boilerplate code."
  },
  {
    id: 19,
    question: "Which function is used to create a Redux store?",
    options: [
      "createStore",
      "makeStore",
      "initStore",
      "storeFactory"
    ],
    correctAnswer: 0,
    explanation: "createStore is used to create a Redux store."
  },
  {
    id: 20,
    question: "What is an action in Redux?",
    options: [
      "A function that updates the UI",
      "An object describing a change",
      "A reducer",
      "A React component"
    ],
    correctAnswer: 1,
    explanation: "An action is a plain object that describes a change to the state."
  },
  {
    id: 21,
    question: "Which hook can be used to memoize expensive calculations in React?",
    options: [
      "useMemo",
      "useEffect",
      "useState",
      "useRef"
    ],
    correctAnswer: 0,
    explanation: "useMemo memoizes the result of a function to avoid expensive recalculations."
  },
  {
    id: 22,
    question: "What does the 'Provider' component from react-redux do?",
    options: [
      "Provides routing",
      "Connects React to Redux store",
      "Handles API calls",
      "Manages component state"
    ],
    correctAnswer: 1,
    explanation: "Provider makes the Redux store available to the rest of your app."
  },
  {
    id: 23,
    question: "Which of the following is a valid way to update state in React?",
    options: [
      "Directly mutate state",
      "Use setState or useState setter",
      "Change props",
      "Reload the page"
    ],
    correctAnswer: 1,
    explanation: "State should be updated using setState (class) or the setter from useState (function)."
  },
  {
    id: 24,
    question: "What is the purpose of middleware in Redux?",
    options: [
      "To style components",
      "To intercept actions and add custom logic",
      "To render UI",
      "To combine reducers"
    ],
    correctAnswer: 1,
    explanation: "Middleware can intercept actions and add custom logic, such as async operations."
  },
  {
    id: 25,
    question: "Which hook is used to access a DOM element directly in React?",
    options: [
      "useState",
      "useEffect",
      "useRef",
      "useMemo"
    ],
    correctAnswer: 2,
    explanation: "useRef is used to access and interact with DOM elements directly."
  },
  {
    id: 26,
    question: "What is the recommended way to handle asynchronous logic in Redux?",
    options: [
      "Reducers",
      "Middleware like redux-thunk",
      "Actions",
      "React hooks"
    ],
    correctAnswer: 1,
    explanation: "Async logic is handled using middleware such as redux-thunk or redux-saga."
  },
  {
    id: 27,
    question: "Which lifecycle method is used to clean up resources in class components?",
    options: [
      "componentDidMount",
      "componentWillUnmount",
      "componentDidUpdate",
      "shouldComponentUpdate"
    ],
    correctAnswer: 1,
    explanation: "componentWillUnmount is used to clean up resources before a component is removed."
  },
  {
    id: 28,
    question: "What is the main benefit of using keys in React lists?",
    options: [
      "Improves performance and helps React identify changed items",
      "Adds styling",
      "Binds event handlers",
      "Optimizes API calls"
    ],
    correctAnswer: 0,
    explanation: "Keys help React efficiently update and re-render lists."
  },
  {
    id: 29,
    question: "Which hook allows you to persist values across renders without causing a re-render?",
    options: [
      "useState",
      "useEffect",
      "useRef",
      "useMemo"
    ],
    correctAnswer: 2,
    explanation: "useRef allows you to persist values across renders without triggering a re-render."
  },
  {
    id: 30,
    question: "What is the main purpose of Redux middleware?",
    options: [
      "To update the UI",
      "To intercept and handle actions",
      "To create reducers",
      "To manage component state"
    ],
    correctAnswer: 1,
    explanation: "Middleware intercepts actions before they reach the reducer, allowing for custom logic."
  },
  {
    id: 31,
    question: "Which React hook would you use to run code only once when a component mounts?",
    options: [
      "useState",
      "useEffect",
      "useMemo",
      "useRef"
    ],
    correctAnswer: 1,
    explanation: "useEffect with an empty dependency array runs only once after the component mounts."
  },
  {
    id: 32,
    question: "What is the recommended way to update state based on the previous state in React?",
    options: [
      "Direct assignment",
      "Passing a function to setState/useState setter",
      "Using props",
      "Using useEffect"
    ],
    correctAnswer: 1,
    explanation: "Pass a function to setState or the useState setter to safely update based on previous state."
  },
  {
    id: 33,
    question: "Which Redux function is used to listen for state changes?",
    options: [
      "subscribe",
      "dispatch",
      "combineReducers",
      "createStore"
    ],
    correctAnswer: 0,
    explanation: "store.subscribe is used to listen for state changes in Redux."
  },
  {
    id: 34,
    question: "What does the useEffect hook return for cleanup?",
    options: [
      "A boolean",
      "A function",
      "An object",
      "Nothing"
    ],
    correctAnswer: 1,
    explanation: "useEffect can return a cleanup function that runs when the component unmounts or before the effect runs again."
  },
  // Additional questions
  {
    id: 35,
    question: "Which React hook is used to optimize performance by memoizing components?",
    options: [
      "useMemo",
      "useCallback",
      "useRef",
      "React.memo"
    ],
    correctAnswer: 3,
    explanation: "React.memo is used to memoize functional components to prevent unnecessary re-renders."
  },
  {
    id: 36,
    question: "What is the main purpose of the useCallback hook?",
    options: [
      "To memoize values",
      "To memoize functions",
      "To fetch data",
      "To manage state"
    ],
    correctAnswer: 1,
    explanation: "useCallback memoizes functions so they are not recreated on every render."
  },
  {
    id: 37,
    question: "Which Redux middleware is commonly used for handling async actions?",
    options: [
      "redux-logger",
      "redux-thunk",
      "redux-devtools",
      "redux-persist"
    ],
    correctAnswer: 1,
    explanation: "redux-thunk allows you to write async logic that interacts with the Redux store."
  },
  {
    id: 38,
    question: "What is the main benefit of using useSelector in React-Redux?",
    options: [
      "It dispatches actions",
      "It selects state from the Redux store",
      "It creates reducers",
      "It manages local state"
    ],
    correctAnswer: 1,
    explanation: "useSelector lets you read data from the Redux store state."
  },
  {
    id: 39,
    question: "Which hook should you use to avoid unnecessary re-renders when passing functions as props?",
    options: [
      "useMemo",
      "useCallback",
      "useEffect",
      "useRef"
    ],
    correctAnswer: 1,
    explanation: "useCallback memoizes functions so their reference doesn't change unless dependencies change."
  },
  {
    id: 40,
    question: "What is the main difference between useEffect and useLayoutEffect?",
    options: [
      "useEffect runs after paint, useLayoutEffect runs before paint",
      "useEffect is for async code, useLayoutEffect is for sync code",
      "useEffect is for state, useLayoutEffect is for props",
      "No difference"
    ],
    correctAnswer: 0,
    explanation: "useLayoutEffect runs synchronously after all DOM mutations but before the browser paints."
  },
  {
    id: 41,
    question: "Which Redux function is used to apply middleware?",
    options: [
      "applyMiddleware",
      "combineReducers",
      "createStore",
      "dispatch"
    ],
    correctAnswer: 0,
    explanation: "applyMiddleware is used to enhance the Redux store with middleware."
  },
  {
    id: 42,
    question: "What is the main purpose of the Redux reducer?",
    options: [
      "To dispatch actions",
      "To update state based on actions",
      "To fetch data",
      "To render UI"
    ],
    correctAnswer: 1,
    explanation: "Reducers specify how the application's state changes in response to actions."
  },
  {
    id: 43,
    question: "Which hook is used to store mutable values that do not cause re-render?",
    options: [
      "useState",
      "useEffect",
      "useRef",
      "useMemo"
    ],
    correctAnswer: 2,
    explanation: "useRef stores mutable values that persist across renders but do not trigger re-renders."
  },
  {
    id: 44,
    question: "What is the main purpose of the Redux action creator?",
    options: [
      "To create actions",
      "To create reducers",
      "To create stores",
      "To create middleware"
    ],
    correctAnswer: 0,
    explanation: "Action creators are functions that return action objects."
  },
  {
    id: 45,
    question: "Which hook is used to manage local component state?",
    options: [
      "useState",
      "useEffect",
      "useRef",
      "useMemo"
    ],
    correctAnswer: 0,
    explanation: "useState is used to manage local state in functional components."
  },
  {
    id: 46,
    question: "What is the main purpose of the Redux DevTools?",
    options: [
      "To debug Redux state changes",
      "To style components",
      "To fetch data",
      "To manage component state"
    ],
    correctAnswer: 0,
    explanation: "Redux DevTools help you inspect and debug Redux state changes."
  },
  {
    id: 47,
    question: "Which hook is used to perform side effects in React?",
    options: [
      "useState",
      "useEffect",
      "useRef",
      "useMemo"
    ],
    correctAnswer: 1,
    explanation: "useEffect is used for side effects like data fetching and subscriptions."
  },
  {
    id: 48,
    question: "What is the main purpose of the Redux store?",
    options: [
      "To hold the application state",
      "To render UI",
      "To fetch data",
      "To manage props"
    ],
    correctAnswer: 0,
    explanation: "The Redux store holds the entire state tree of your application."
  },
  {
    id: 49,
    question: "Which hook is used to access the Redux dispatch function?",
    options: [
      "useSelector",
      "useDispatch",
      "useEffect",
      "useState"
    ],
    correctAnswer: 1,
    explanation: "useDispatch gives you access to the Redux dispatch function."
  },
  {
    id: 50,
    question: "What is the main purpose of the useMemo hook?",
    options: [
      "To memoize values",
      "To memoize functions",
      "To fetch data",
      "To manage state"
    ],
    correctAnswer: 0,
    explanation: "useMemo memoizes the result of a function to avoid expensive recalculations."
  },
  {
    id: 51,
    question: "Which Redux function is used to combine multiple reducers?",
    options: [
      "combineReducers",
      "applyMiddleware",
      "createStore",
      "dispatch"
    ],
    correctAnswer: 0,
    explanation: "combineReducers combines multiple reducers into one."
  },
  {
    id: 52,
    question: "What is the main benefit of using Redux Toolkit's createSlice?",
    options: [
      "It simplifies reducer and action creation",
      "It fetches data",
      "It manages component state",
      "It applies middleware"
    ],
    correctAnswer: 0,
    explanation: "createSlice simplifies writing reducers and actions in Redux Toolkit."
  },
  {
    id: 53,
    question: "Which hook is used to access context in React?",
    options: [
      "useContext",
      "useState",
      "useEffect",
      "useRef"
    ],
    correctAnswer: 0,
    explanation: "useContext lets you access the value of a React context."
  },
  {
    id: 54,
    question: "What is the main purpose of the useReducer hook?",
    options: [
      "To manage complex state logic",
      "To fetch data",
      "To memoize values",
      "To access context"
    ],
    correctAnswer: 0,
    explanation: "useReducer is used for managing complex state logic in React."
  }
);