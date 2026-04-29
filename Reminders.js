import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import "./Reminders.css";

function Reminders() {

  const [medicine, setMedicine] = useState("");
  const [time, setTime] = useState("");
  const [reminders, setReminders] = useState([]);

  // Add Reminder
  const addReminder = () => {

    if (!medicine || !time) {

      alert("Please enter medicine and time.");
      return;

    }

    const newReminder = {
      medicine,
      time
    };

    setReminders([
      ...reminders,
      newReminder
    ]);

    setMedicine("");
    setTime("");

  };

  // Delete Reminder
  const deleteReminder = (index) => {

    const updatedReminders =
      reminders.filter((_, i) => i !== index);

    setReminders(updatedReminders);

  };

  return (

    <div className="layout">

      <div className="main-content">

        <h1 className="page-title">
          Reminders
        </h1>

        <p className="page-subtitle">
          Manage your medicine and health reminders.
        </p>

        {/* Add Reminder Card */}

        <div className="reminder-card">

          <input
            type="text"
            placeholder="Enter medicine name"
            value={medicine}
            onChange={(e) =>
              setMedicine(e.target.value)
            }
          />

          <input
            type="time"
            value={time}
            onChange={(e) =>
              setTime(e.target.value)
            }
          />

          <button
            className="add-btn"
            onClick={addReminder}
          >
            Add Reminder
          </button>

        </div>

        {/* Reminder List */}

        <div className="reminder-list">

          {reminders.map((item, index) => (

            <div
              className="reminder-item"
              key={index}
            >

              <div>

                <h3>{item.medicine}</h3>

                <p>🕒 {item.time}</p>

              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteReminder(index)
                }
              >
                Delete
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>

  );

}

export default Reminders;