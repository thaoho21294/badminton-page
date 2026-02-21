import { useState, type ChangeEvent, type FormEvent } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";

function App() {
  const [username, setUsername] = useState("");
  // form fields
  const [name, setName] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value);
  };

  const handleSubmitUsername = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const nextUsername = name.trim();
      if (!nextUsername) return;
      // await writeUserData(nextUsername);
      setUsername(nextUsername);
    } catch (error) {
      console.error(error);
      alert("Error saving username");
    }
  };

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Welcome {username || "Guest"}</h1>
      {!username && (
        <div className="card">
          <p>Please enter your username to continue.</p>
          <form onSubmit={handleSubmitUsername}>
            <input type="input" value={name} onChange={handleChange} />
            <button type="submit">Save</button>
          </form>
        </div>
      )}
    </>
  );
}

export default App;
