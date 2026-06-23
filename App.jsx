import RegistrationForm from "./components/RegistrationForm";
import ParticipantList from "./components/ParticipantList";
import { useState } from "react";
import RegistrationForm from "./components/RegistrationForm";
import ParticipantList from "./components/ParticipantList";
import "./App.css";

function App() {
  const [participants, setParticipants] = useState([]);

  const addParticipant = (participant) => {

    const exists = participants.some(
      (p) => p.email === participant.email
    );

    if (exists) {
      alert("Email already registered!");
      return;
    }

    setParticipants([...participants, participant]);
  };

  return (
    <div className="container">
      <h1>Workshop Registration App</h1>

      <RegistrationForm
        addParticipant={addParticipant}
      />

      <ParticipantList
        participants={participants}
      />
    </div>
  );
}

export default App;