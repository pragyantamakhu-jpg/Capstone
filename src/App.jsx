import { useState } from "react";
import "./App.css";

const initialValues = {
  fullName: "",
  email: "",
  password: "",
  theme: "light",
  notifications: true,
  weeklyReport: false,
};

function validateForm(values) {
  const nextErrors = {};

  if (!values.fullName.trim()) {
    nextErrors.fullName = "Full name is required.";
  } else if (values.fullName.trim().length < 2) {
    nextErrors.fullName = "Name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    nextErrors.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    nextErrors.email = "Enter a valid email address.";
  }

  if (!values.password) {
    nextErrors.password = "Password is required.";
  } else if (values.password.length < 8) {
    nextErrors.password = "Password must be at least 8 characters.";
  }

  return nextErrors;
}

function App() {
  const [formValues, setFormValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSaved, setIsSaved] = useState(false);

  const handleChange = (event) => {
    const { name, type, checked, value } = event.target;

    setFormValues((currentValues) => ({
      ...currentValues,
      [name]: type === "checkbox" ? checked : value,
    }));

    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: undefined,
    }));

    setIsSaved(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const nextErrors = validateForm(formValues);
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      setIsSaved(false);
      return;
    }

    setIsSaved(true);
  };

  return (
    <main className="settings-page">
      <section className="settings-card">
        <div className="settings-header">
          <p className="eyebrow">Account</p>
          <h1>Settings</h1>
          <p className="subtitle">
            Manage your profile details and notification preferences.
          </p>
        </div>

        <form className="settings-form" onSubmit={handleSubmit} noValidate>
          <div className="field-row two-columns">
            <label className="field">
              <span>Full name</span>
              <input
                type="text"
                name="fullName"
                value={formValues.fullName}
                onChange={handleChange}
                className={errors.fullName ? "input-error" : ""}
                placeholder="Jane Doe"
              />
              {errors.fullName && <small>{errors.fullName}</small>}
            </label>

            <label className="field">
              <span>Email</span>
              <input
                type="email"
                name="email"
                value={formValues.email}
                onChange={handleChange}
                className={errors.email ? "input-error" : ""}
                placeholder="jane@example.com"
              />
              {errors.email && <small>{errors.email}</small>}
            </label>
          </div>

          <label className="field">
            <span>Password</span>
            <input
              type="password"
              name="password"
              value={formValues.password}
              onChange={handleChange}
              className={errors.password ? "input-error" : ""}
              placeholder="Minimum 8 characters"
            />
            {errors.password && <small>{errors.password}</small>}
          </label>

          <label className="field">
            <span>Theme</span>
            <select
              name="theme"
              value={formValues.theme}
              onChange={handleChange}
            >
              <option value="light">Light</option>
              <option value="dark">Dark</option>
              <option value="system">System default</option>
            </select>
          </label>

          <div className="toggle-group">
            <label className="toggle">
              <input
                type="checkbox"
                name="notifications"
                checked={formValues.notifications}
                onChange={handleChange}
              />
              <span>Enable push notifications</span>
            </label>

            <label className="toggle">
              <input
                type="checkbox"
                name="weeklyReport"
                checked={formValues.weeklyReport}
                onChange={handleChange}
              />
              <span>Send weekly summary</span>
            </label>
          </div>

          <div className="form-actions">
            <button type="submit" className="primary-button">
              Save changes
            </button>
          </div>

          {isSaved && (
            <p className="success-message" aria-live="polite">
              Settings saved successfully.
            </p>
          )}
        </form>
      </section>
    </main>
  );
}

export default App;
