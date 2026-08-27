import { useState } from "react";
import "./SettingsForm.css";

const initialValues = {
  name: "",
  email: "",
  password: "",
  theme: "system",
  notifications: { productUpdates: true, weeklyDigest: false },
};

function validate(values) {
  const errors = {};
  if (values.name.trim().length < 2)
    errors.name = "Full name must be at least 2 characters.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "Enter a valid email address.";
  if (values.password.length < 8)
    errors.password = "Password must be at least 8 characters.";
  return errors;
}

function SettingsForm({ onSubmit }) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function updateValue(event) {
    const { name, value } = event.target;
    setValues((currentValues) => ({ ...currentValues, [name]: value }));
  }

  function validateField(fieldName) {
    const fieldErrors = validate(values);
    setErrors((currentErrors) => ({
      ...currentErrors,
      [fieldName]: fieldErrors[fieldName],
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    if (isSubmitting) return;
    const validationErrors = validate(values);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setIsSubmitting(true);
    try {
      await onSubmit(values);
    } finally {
      setIsSubmitting(false);
    }
  }

  const isInvalid = Object.keys(validate(values)).length > 0;

  return (
    <form className="settings-form" onSubmit={handleSubmit} noValidate>
      <h1>Account settings</h1>
      <p className="settings-form__intro">
        Manage your profile and preferences.
      </p>
      <div className="settings-form__fields">
        <div className="settings-form__field">
          <label htmlFor="full-name">Full name</label>
          <input
            id="full-name"
            name="name"
            type="text"
            value={values.name}
            onChange={updateValue}
            onBlur={() => validateField("name")}
            aria-invalid={errors.name ? "true" : undefined}
            aria-describedby={errors.name ? "full-name-error" : undefined}
            required
          />
          {errors.name && (
            <p id="full-name-error" className="settings-form__error">
              {errors.name}
            </p>
          )}
        </div>
        <div className="settings-form__field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            value={values.email}
            onChange={updateValue}
            onBlur={() => validateField("email")}
            aria-invalid={errors.email ? "true" : undefined}
            aria-describedby={errors.email ? "email-error" : undefined}
            required
          />
          {errors.email && (
            <p id="email-error" className="settings-form__error">
              {errors.email}
            </p>
          )}
        </div>
        <div className="settings-form__field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            value={values.password}
            onChange={updateValue}
            onBlur={() => validateField("password")}
            aria-invalid={errors.password ? "true" : undefined}
            aria-describedby={errors.password ? "password-error" : undefined}
            required
          />
          {errors.password && (
            <p id="password-error" className="settings-form__error">
              {errors.password}
            </p>
          )}
        </div>
        <div className="settings-form__field">
          <label htmlFor="theme">Theme</label>
          <select
            id="theme"
            name="theme"
            value={values.theme}
            onChange={updateValue}
          >
            <option value="system">System</option>
            <option value="light">Light</option>
            <option value="dark">Dark</option>
          </select>
        </div>
      </div>
      <fieldset className="settings-form__notifications">
        <legend>Notifications</legend>
        <label>
          <input
            type="checkbox"
            checked={values.notifications.productUpdates}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                notifications: {
                  ...current.notifications,
                  productUpdates: event.target.checked,
                },
              }))
            }
          />{" "}
          Product updates
        </label>
        <label>
          <input
            type="checkbox"
            checked={values.notifications.weeklyDigest}
            onChange={(event) =>
              setValues((current) => ({
                ...current,
                notifications: {
                  ...current.notifications,
                  weeklyDigest: event.target.checked,
                },
              }))
            }
          />{" "}
          Weekly digest
        </label>
      </fieldset>
      <button type="submit" disabled={isInvalid || isSubmitting}>
        {isSubmitting ? "Saving..." : "Save settings"}
      </button>
    </form>
  );
}

export { validate };
export default SettingsForm;
