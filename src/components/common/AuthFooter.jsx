import React from 'react';
import { Link } from 'react-router-dom';

export default function AuthFooter({ 
  showSignUpLink = true, 
  showSignInLink = false,
  showSignUpNotice = false   // legal line shown only on signup
}) {
  return (
    <div>
      {/* "Don't have an account? Sign up" */}
      {showSignUpLink && (
        <div className="auth-footer-link-row">
          <p className="auth-footer-link-text">
            Don't have an account?{' '}
            <Link to="/signup">Sign up</Link>
          </p>
        </div>
      )}

      {/* "Already have an account? Sign in" */}
      {showSignInLink && (
        <div className="auth-footer-link-row">
          <p className="auth-footer-link-text">
            Already have an account?{' '}
            <Link to="/signin">Sign in</Link>
          </p>
        </div>
      )}

      {/* Signup legal notice */}
      {showSignUpNotice && (
        <div className="auth-privacy">
          <p>
            By creating an account you certify that you are over
            the age of 18 and agree to our{' '}
            <a href="#">Privacy Policy</a>
            {' '}and{' '}
            <a href="#">Cookie Policy</a>.
          </p>
        </div>
      )}

      {/* Generic privacy notice (signin only) */}
      {!showSignUpNotice && (
        <div className="auth-privacy">
          <p>
            Not your device? Use a private window. See our{' '}
            <a href="#">Privacy Policy</a>
            {' '}for more info.
          </p>
        </div>
      )}
    </div>
  );
}
