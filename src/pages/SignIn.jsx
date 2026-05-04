import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../components/common/AuthHeader';
import AuthForm from '../components/common/AuthForm';
import AuthFooter from '../components/common/AuthFooter';
import api from '../api';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await api.post('/login', { email, password });
      if (res.data) {
        // Save token to localStorage for instructor testing/Postman compatibility
        if (res.data.token) {
          localStorage.setItem('token', res.data.token);
        }
        navigate('/'); // redirect to homepage after successful login as per instructions
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="signin-page">
      <AuthHeader />
      
      <div className="signin-body">
        <div className="signin-card">
          <AuthForm
            title="Sign in to Coinbase"
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            onSubmit={handleLogin}
            error={error}
            loading={loading}
            buttonText="Continue"
            showSocialButtons={true}
            showPasskeyButton={true}
          >
            <AuthFooter showSignUpLink={true} showSignInLink={false} />
          </AuthForm>
        </div>
      </div>
    </div>
  );
}