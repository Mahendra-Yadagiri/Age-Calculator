import './App.css';
import { useState } from "react";
import moment from "moment";

function App() {
  const [birthDate, setBirthDate] = useState("");
  const [ageResult, setAgeResult] = useState(null);

  const calculateAge = () => {
    if (!birthDate) {
      alert("Please select your birth date!");
      return;
    }

    const today = moment();
    const dob = moment(birthDate);

    const years = today.diff(dob, "years");
    const months = today.diff(dob.add(years, "years"), "months");
    const days = today.diff(dob.add(months, "months"), "days");

    setAgeResult({ years, months, days });
  };

  return (
    <div className='body'>
    <div className="App">
      <div className="container">
        <h1 className="title">🧮 Age Calculator</h1>

        {/* Input Section */}
        <div className="input-row">
          <label className="label">
            <b>Select Your Birth Date:</b>
          </label>
          <input
            className="date-input"
            type="date"
            min="1900-01-01"
            max={moment().format("YYYY-MM-DD")}
            value={birthDate}
            onChange={(e) => setBirthDate(e.target.value)}
          />
        </div>

        {/* Button */}
        <div className="button-row">
          <button onClick={calculateAge} className="btn">
            Calculate Age
          </button>
        </div>

        {/* Result Section */}
        {ageResult && (
          <div className="result-box">
            <h3 className="result-title">🎉 Your Age Result</h3>
            <p className="result-text">
              Your Age is: <span className="result-value">{ageResult.years} Years, {ageResult.months} Months, and {ageResult.days} Days</span>
            </p>
          </div>
        )}

        <hr className="divider" />
        <p className="note"><b>Note:</b> You can only choose dates starting from <span className="note-strong">1900</span>.</p>
      </div>
    </div>
    </div>
  );
}

export default App;
