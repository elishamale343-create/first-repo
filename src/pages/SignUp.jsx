import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthHeader from '../components/common/AuthHeader';
import AuthForm from '../components/common/AuthForm';
import AuthFooter from '../components/common/AuthFooter';
import api from '../api';

export default function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      setError(null);
      setLoading(true);
      const res = await api.post('/register', { name, email, password });
      if (res.data) {
        navigate('/signin'); // redirect to sign-in page after successful registration
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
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
            title="Create your account"
            subtitle="Access all that Coinbase has to offer with a single account."
            name={name}
            setName={setName}
            email={email}
            setEmail={setEmail}
            password={password}
            setPassword={setPassword}
            onSubmit={handleRegister}
            error={error}
            loading={loading}
            buttonText="Continue"
            showSocialButtons={true}
            showPasskeyButton={false}
            socialLabel="Sign up"
          >
            <AuthFooter 
              showSignUpLink={false} 
              showSignInLink={true}
              showSignUpNotice={true}
            />
          </AuthForm>
        </div>
      </div>
    </div>
  );
}