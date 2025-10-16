import React, { useState } from 'react';

function FormValidation() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailTouched, setEmailTouched] = useState(false);

  // Simple email validation regex
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordIsValid = password.length >= 6; // e.g. password must be at least 6 chars
  const formIsValid = emailIsValid && passwordIsValid;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formIsValid) {
      alert('Form submitted!');
      // Handle form submission logic here
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div>
        <label>Email:</label><br />
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          onBlur={() => setEmailTouched(true)}
          required
        />
        {!emailIsValid && emailTouched && (
          <div style={{ color: 'red' }}>Please enter a valid email address.</div>
        )}
      </div>

      <div style={{ marginTop: '10px' }}>
        <label>Password:</label><br />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {password.length > 0 && !passwordIsValid && (
          <div style={{ color: 'red' }}>
            Password must be at least 6 characters.
          </div>
        )}
      </div>

      <button type="submit" disabled={!formIsValid} style={{ marginTop: '15px' }}>
        Submit
      </button>
    </form>
  );
}

export default FormValidation;