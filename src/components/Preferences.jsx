import React, { useEffect, useState } from "react";

function Preferences() {
  const defaultPreferences = {
    darkMode: false,
    accentColor: "#0d6efd",
    language: "en",
    timeFormat: "12h",
    timezone: "IST",
    notifications: true,
    emailNotifications: true,
    pushNotifications: false,
    sound: true,
    defaultPage: "dashboard",
    layout: "grid",
    itemsPerPage: 10,
  };

  const [preferences, setPreferences] = useState(defaultPreferences);

  // Load preferences from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("userPreferences");
    if (saved) {
      setPreferences(JSON.parse(saved));
    }
  }, []);

  // Apply Dark Mode instantly
  useEffect(() => {
    if (preferences.darkMode) {
      document.body.classList.add("bg-dark", "text-light");
    } else {
      document.body.classList.remove("bg-dark", "text-light");
    }
  }, [preferences.darkMode]);

  // Handle change
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPreferences((prev) => {
      const updated = {
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      };
      localStorage.setItem("userPreferences", JSON.stringify(updated));
      return updated;
    });
  };

  // Save preferences
  const handleSubmit = (e) => {
    e.preventDefault();
    localStorage.setItem("userPreferences", JSON.stringify(preferences));
    alert("Preferences saved!");
  };

  // Reset preferences
  const handleReset = () => {
    localStorage.removeItem("userPreferences");
    setPreferences(defaultPreferences);
    alert("Preferences reset to default!");
  };

  return (
    <div className="container mt-4 p-4">
      <h4 className="mb-3 text-center">User Preferences</h4>
      <form onSubmit={handleSubmit}>
        
        {/* Theme Settings */}
        <div className="card mb-3 p-3">
          <h5>Theme</h5>
          <div className="form-check form-switch mb-2">
            <input
              className="form-check-input"
              type="checkbox"
              name="darkMode"
              checked={preferences.darkMode}
              onChange={handleChange}
            />
            <label className="form-check-label">Enable Dark Mode</label>
          </div>
        </div>

        {/* Language & Region */}
        <div className="card mb-3 p-3">
          <h5>Language & Region</h5>
          <div className="mb-2">
            <label>Language</label>
            <select
              className="form-select"
              name="language"
              value={preferences.language}
              onChange={handleChange}
            >
              <option value="en">English</option>
              <option value="hi">Hindi</option>
              <option value="ta">Tamil</option>
              <option value="fr">French</option>
            </select>
          </div>
          <div className="mb-2">
            <label>Time Format</label>
            <select
              className="form-select"
              name="timeFormat"
              value={preferences.timeFormat}
              onChange={handleChange}
            >
              <option value="12h">12-Hour</option>
              <option value="24h">24-Hour</option>
            </select>
          </div>
          <div className="mb-2">
            <label>Timezone</label>
            <select
              className="form-select"
              name="timezone"
              value={preferences.timezone}
              onChange={handleChange}
            >
              <option value="IST">IST</option>
              <option value="GMT">GMT</option>
              <option value="EST">EST</option>
              <option value="PST">PST</option>
            </select>
          </div>
        </div>
        
        {/* Buttons */}
        <div className="d-flex gap-2">
          <button type="submit" className="btn btn-primary">
            Save Preferences
          </button>
          <button
            type="button"
            className="btn btn-secondary"
            onClick={handleReset}
          >
            Reset to Default
          </button>
        </div>
      </form>
    </div>
  );
}

export default Preferences;
