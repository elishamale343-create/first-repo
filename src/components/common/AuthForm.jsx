import React from 'react';

export default function AuthForm({ 
  title,
  subtitle,
  email, 
  setEmail, 
  password,
  setPassword,
  name,
  setName,
  onSubmit,
  error,
  loading,
  buttonText, 
  showSocialButtons = true,
  showPasskeyButton = true,
  socialLabel = 'Sign In',   // "Sign In" for signin, "Sign up" for signup
  children 
}) {
  return (
    <div className="auth-form-root">
      {/* Title */}
      <h2 className="auth-title">{title}</h2>

      {/* Optional subtitle */}
      {subtitle && (
        <p className="auth-subtitle">{subtitle}</p>
      )}

      {/* Error Message */}
      {error && (
        <div style={{ color: 'red', marginBottom: '1rem', fontSize: '14px' }}>
          {error}
        </div>
      )}

      {/* Name Input (Only shown if setName is provided) */}
      {setName && (
        <div className="auth-field" style={{ marginBottom: '1rem' }}>
          <label htmlFor="name" className="auth-label">Name</label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="auth-input"
            placeholder="Your full name"
            autoComplete="name"
          />
        </div>
      )}

      {/* Email Input */}
      <div className="auth-field" style={{ marginBottom: '1rem' }}>
        <label htmlFor="email" className="auth-label">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="auth-input"
          placeholder="Your email address"
          autoComplete="email"
        />
      </div>

      {/* Password Input */}
      <div className="auth-field" style={{ marginBottom: '1rem' }}>
        <label htmlFor="password" className="auth-label">Password</label>
        <input
          id="password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="auth-input"
          placeholder="Your password"
          autoComplete="current-password"
        />
      </div>

      {/* Continue Button */}
      <button className="auth-continue-btn" type="button" onClick={onSubmit} disabled={loading}>
        {loading ? 'Processing...' : buttonText}
      </button>

      {/* Social Sign In */}
      {showSocialButtons && (
        <div className="auth-social-section">
          {/* OR Divider */}
          <div className="auth-or">or</div>

          {/* Passkey */}
          {showPasskeyButton && (
            <button className="auth-social-btn" type="button">
              <span className="auth-social-icon">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="7" r="3.5" stroke="white" strokeWidth="1.7"/>
                  <path d="M4.5 20c0-4.142 3.358-7.5 7.5-7.5s7.5 3.358 7.5 7.5" stroke="white" strokeWidth="1.7" strokeLinecap="round"/>
                  <circle cx="18.5" cy="18.5" r="2.5" fill="white"/>
                  <path d="M18.5 21v2M18.5 21H16M18.5 21H21" stroke="#0A0B0D" strokeWidth="1.5" strokeLinecap="round"/>
                </svg>
              </span>
              <span className="auth-social-label">{socialLabel} with Passkey</span>
            </button>
          )}

          {/* Google */}
          <button className="auth-social-btn" type="button">
            <span className="auth-social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
            </span>
            <span className="auth-social-label">{socialLabel} with Google</span>
          </button>

          {/* Apple */}
          <button className="auth-social-btn" type="button">
            <span className="auth-social-icon">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
            </span>
            <span className="auth-social-label">{socialLabel} with Apple</span>
          </button>
        </div>
      )}

      {children}
    </div>
  );
}
