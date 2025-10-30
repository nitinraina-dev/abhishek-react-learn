
## 🔹 What is `useEffect`?

`useEffect` is a **React Hook** that lets you **run side effects** in functional components.

> 🧠 A “side effect” means *anything that happens outside the React rendering process*, such as:

* Fetching data from an API
* Updating the DOM manually
* Setting up a timer
* Working with `localStorage`
* Adding event listeners

---

## 🔹 Syntax

```jsx
useEffect(() => {
  // Your side effect logic
  return () => {
    // Cleanup (optional)
  };
}, [dependencies]);
```

---

## 🔹 How It Works — Step by Step

### 1. The Effect Function

Whatever you write inside the first function (the callback) will run **after React renders the component** to the DOM.

Example:

```jsx
useEffect(() => {
  console.log("Component rendered or updated");
});
```

This runs **after every render**, because we didn’t specify any dependency array.

---

### 2. The Dependency Array (`[]`)

This second argument controls **when** the effect runs.

#### (a) No dependency array

```jsx
useEffect(() => {
  console.log("Runs after every render");
});
```

✅ Runs **every time** the component re-renders.

---

#### (b) Empty array `[]`

```jsx
useEffect(() => {
  console.log("Runs only once after first render");
}, []);
```

✅ Runs **only once** when the component is mounted (like `componentDidMount` in class components).

---

#### (c) With dependencies

```jsx
useEffect(() => {
  console.log("Runs when count changes");
}, [count]);
```

✅ Runs **only when** `count` value changes.
This is the most common pattern.

---

### 3. Cleanup Function (Optional)

Some effects need to **clean up** when the component unmounts or before re-running the effect.

Example:

```jsx
useEffect(() => {
  const timer = setInterval(() => {
    console.log("Running...");
  }, 1000);

  // Cleanup
  return () => {
    clearInterval(timer);
    console.log("Cleaned up!");
  };
}, []);
```

✅ Cleanup runs when:

* The component unmounts
* OR before the effect runs again (if dependencies changed)

---

## 🔹 Real Example: Fetching Data

```jsx
import { useEffect, useState } from "react";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    async function getUsers() {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsers(data);
    }
    getUsers();
  }, []); // Runs once

  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
}
```

✅ Fetches data **once** when the component mounts.

---

## 🔹 When `useEffect` Runs

React follows this order:

1. **Render phase** → React builds the virtual DOM.
2. **Commit phase** → React updates the real DOM.
3. **Effect phase** → React runs the effects (useEffect callbacks).

So `useEffect` always runs **after** the browser paints the UI.

---

## 🔹 Common Mistakes

| Mistake                                                     | Why it’s wrong               | Fix                                    |
| ----------------------------------------------------------- | ---------------------------- | -------------------------------------- |
| Forgetting dependency                                       | Can cause stale data or bugs | Add the variable to `[deps]`           |
| Putting function definitions inside useEffect unnecessarily | Causes re-runs               | Move functions outside or memoize them |
| Updating state inside useEffect without condition           | Infinite loop                | Add proper dependency control          |

---

## 🔹 Quick Summary

| Type                 | Syntax                             | Runs                        |
| -------------------- | ---------------------------------- | --------------------------- |
| After every render   | `useEffect(() => {...})`           | Every render                |
| Only once            | `useEffect(() => {...}, [])`       | On mount                    |
| On dependency change | `useEffect(() => {...}, [dep])`    | When dep changes            |
| Cleanup              | `return () => {...}` inside effect | On unmount or before re-run |

---
