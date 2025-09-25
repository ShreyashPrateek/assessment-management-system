import { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { authAPI } from '../../services/api';

const Register = ({ setUser }) => {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const navigate = useNavigate();
  
  const usernameRef = useRef();
  const emailRef = useRef();
  const passwordRef = useRef();
  const confirmPasswordRef = useRef();
  const eyeLRef = useRef();
  const eyeRRef = useRef();
  const handLRef = useRef();
  const handRRef = useRef();

  useEffect(() => {
    const normalEyeStyle = () => {
      if (eyeLRef.current && eyeRRef.current) {
        eyeLRef.current.style.cssText = `left:0.6em; top: 0.6em;`;
        eyeRRef.current.style.cssText = `right:0.6em; top:0.6em;`;
      }
    };

    const normalHandStyle = () => {
      if (handLRef.current && handRRef.current) {
        handLRef.current.style.cssText = `height: 2.81em; top:8.4em; left:7.5em; transform: rotate(0deg);`;
        handRRef.current.style.cssText = `height: 2.81em; top: 8.4em; right: 7.5em; transform: rotate(0deg)`;
      }
    };

    const handleTextFocus = () => {
      if (eyeLRef.current && eyeRRef.current) {
        eyeLRef.current.style.cssText = `left: 0.75em; top: 1.12em;`;
        eyeRRef.current.style.cssText = `right: 0.75em; top: 1.12em;`;
      }
      normalHandStyle();
    };

    const handlePasswordFocus = () => {
      if (handLRef.current && handRRef.current) {
        handLRef.current.style.cssText = `height: 6.56em; top: 3.87em; left: 11.75em; transform: rotate(-155deg);`;
        handRRef.current.style.cssText = `height: 6.56em; top: 3.87em; right: 11.75em; transform: rotate(155deg);`;
      }
      normalEyeStyle();
    };

    const handleClickOutside = (e) => {
      if (e.target !== usernameRef.current && e.target !== emailRef.current && 
          e.target !== passwordRef.current && e.target !== confirmPasswordRef.current) {
        normalEyeStyle();
        normalHandStyle();
      }
    };

    if (usernameRef.current) usernameRef.current.addEventListener('focus', handleTextFocus);
    if (emailRef.current) emailRef.current.addEventListener('focus', handleTextFocus);
    if (passwordRef.current) passwordRef.current.addEventListener('focus', handlePasswordFocus);
    if (confirmPasswordRef.current) confirmPasswordRef.current.addEventListener('focus', handlePasswordFocus);
    document.addEventListener('click', handleClickOutside);

    return () => {
      if (usernameRef.current) usernameRef.current.removeEventListener('focus', handleTextFocus);
      if (emailRef.current) emailRef.current.removeEventListener('focus', handleTextFocus);
      if (passwordRef.current) passwordRef.current.removeEventListener('focus', handlePasswordFocus);
      if (confirmPasswordRef.current) confirmPasswordRef.current.removeEventListener('focus', handlePasswordFocus);
      document.removeEventListener('click', handleClickOutside);
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    if (formData.password.length < 8) {
      setError('Password must be at least 8 characters');
      setLoading(false);
      return;
    }

    if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      setError('Password must contain uppercase, lowercase, and number');
      setLoading(false);
      return;
    }

    try {
      const response = await authAPI.register({
        username: formData.username,
        email: formData.email,
        password: formData.password
      });
      
      console.log('Registration successful:', response.data);
      navigate('/login');
    } catch (error) {
      console.error('Registration error:', error);
      setError(error.response?.data?.error || error.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#f4c531', minHeight: '100vh', fontFamily: 'Poppins, sans-serif' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
        
        .panda-container {
          height: 38em;
          width: 31.25em;
          position: absolute;
          transform: translate(-50%, -50%);
          top: 50%;
          left: 50%;
        }
        
        .panda-form {
          width: 23.75em;
          height: 22em;
          background-color: #ffffff;
          position: absolute;
          transform: translate(-50%, -50%);
          top: calc(50% + 3.1em);
          left: 50%;
          padding: 1em 3.1em 1em 1.5em;
          display: flex;
          flex-direction: column;
          justify-content: center;
          border-radius: 0.5em;
        }
        
        .panda-form label {
          display: block;
          margin-bottom: 0.2em;
          font-weight: 600;
          color: #2e0d30;
          font-size: 0.9em;
        }
        
        .panda-form input {
          font-size: 0.85em;
          font-weight: 400;
          color: #3f3554;
          padding: 0.3em;
          border: none;
          border-bottom: 0.12em solid #3f3554;
          outline: none;
          background: transparent;
          margin-bottom: 0.7em;
          width: 100%;
          box-sizing: border-box;
        }
        
        .panda-form input:focus {
          border-color: #f4c531;
        }
        
        .panda-form button {
          font-size: 0.9em;
          padding: 0.7em 0;
          border-radius: 2em;
          border: none;
          outline: none;
          background-color: #f4c531;
          color: #2e0d30;
          text-transform: uppercase;
          font-weight: 600;
          letter-spacing: 0.15em;
          margin-top: 0.8em;
          cursor: pointer;
        }
        
        .panda-face {
          height: 7.5em;
          width: 8.4em;
          background-color: #ffffff;
          border: 0.18em solid #2e0d30;
          border-radius: 7.5em 7.5em 5.62em 5.62em;
          position: absolute;
          top: 2em;
          margin: auto;
          left: 0;
          right: 0;
        }
        
        .ear-l, .ear-r {
          background-color: #3f3554;
          height: 2.5em;
          width: 2.81em;
          border: 0.18em solid #2e0d30;
          border-radius: 2.5em 2.5em 0 0;
          top: 1.75em;
          position: absolute;
        }
        
        .ear-l {
          transform: rotate(-38deg);
          left: 10.75em;
        }
        
        .ear-r {
          transform: rotate(38deg);
          right: 10.75em;
        }
        
        .blush-l, .blush-r {
          background-color: #ff8bb1;
          height: 1em;
          width: 1.37em;
          border-radius: 50%;
          position: absolute;
          top: 4em;
        }
        
        .blush-l {
          transform: rotate(25deg);
          left: 1em;
        }
        
        .blush-r {
          transform: rotate(-25deg);
          right: 1em;
        }
        
        .eye-l, .eye-r {
          background-color: #3f3554;
          height: 2.18em;
          width: 2em;
          border-radius: 2em;
          position: absolute;
          top: 2.18em;
        }
        
        .eye-l {
          left: 1.37em;
          transform: rotate(-20deg);
        }
        
        .eye-r {
          right: 1.37em;
          transform: rotate(20deg);
        }
        
        .eyeball-l, .eyeball-r {
          height: 0.6em;
          width: 0.6em;
          background-color: #ffffff;
          border-radius: 50%;
          position: absolute;
          left: 0.6em;
          top: 0.6em;
          transition: 1s all;
        }
        
        .eyeball-l {
          transform: rotate(20deg);
        }
        
        .eyeball-r {
          transform: rotate(-20deg);
        }
        
        .nose {
          height: 1em;
          width: 1em;
          background-color: #3f3554;
          position: absolute;
          top: 4.37em;
          margin: auto;
          left: 0;
          right: 0;
          border-radius: 1.2em 0 0 0.25em;
          transform: rotate(45deg);
        }
        
        .nose:before {
          content: "";
          position: absolute;
          background-color: #3f3554;
          height: 0.6em;
          width: 0.1em;
          transform: rotate(-45deg);
          top: 0.75em;
          left: 1em;
        }
        
        .mouth, .mouth:before {
          height: 0.75em;
          width: 0.93em;
          background-color: transparent;
          position: absolute;
          border-radius: 50%;
          box-shadow: 0 0.18em #3f3554;
        }
        
        .mouth {
          top: 5.31em;
          left: 3.12em;
        }
        
        .mouth:before {
          content: "";
          position: absolute;
          left: 0.87em;
        }
        
        .hand-l, .hand-r {
          background-color: #3f3554;
          height: 2.81em;
          width: 2.5em;
          border: 0.18em solid #2e0d30;
          border-radius: 0.6em 0.6em 2.18em 2.18em;
          transition: 1s all;
          position: absolute;
          top: 8.4em;
        }
        
        .hand-l {
          left: 7.5em;
        }
        
        .hand-r {
          right: 7.5em;
        }
        
        .paw-l, .paw-r {
          background-color: #3f3554;
          height: 3.12em;
          width: 3.12em;
          border: 0.18em solid #2e0d30;
          border-radius: 2.5em 2.5em 1.2em 1.2em;
          position: absolute;
          top: 33em;
        }
        
        .paw-l {
          left: 10em;
        }
        
        .paw-r {
          right: 10em;
        }
        
        .paw-l:before, .paw-r:before {
          position: absolute;
          content: "";
          background-color: #ffffff;
          height: 1.37em;
          width: 1.75em;
          top: 1.12em;
          left: 0.55em;
          border-radius: 1.56em 1.56em 0.6em 0.6em;
        }
        
        .paw-l:after, .paw-r:after {
          position: absolute;
          content: "";
          background-color: #ffffff;
          height: 0.5em;
          width: 0.5em;
          border-radius: 50%;
          top: 0.31em;
          left: 1.12em;
          box-shadow: 0.87em 0.37em #ffffff, -0.87em 0.37em #ffffff;
        }
        
        .error-message {
          background-color: #fee;
          border: 1px solid #fcc;
          color: #c33;
          padding: 0.5em;
          border-radius: 0.25em;
          margin-bottom: 1em;
          font-size: 0.8em;
        }
        
        .auth-link {
          text-align: center;
          margin-top: 1em;
          color: #2e0d30;
          text-decoration: none;
          font-size: 0.9em;
        }
        
        .auth-link:hover {
          text-decoration: underline;
        }
        
        @media screen and (max-width: 768px) {
          .panda-container {
            font-size: 12px;
            width: 90vw;
            height: 90vh;
          }
          
          .panda-form {
            width: 85vw;
            height: auto;
            min-height: 18em;
            padding: 1.5em 2em;
            top: calc(50% + 2em);
          }
          
          .panda-face {
            top: 1em;
          }
          
          .ear-l {
            left: 9em;
          }
          
          .ear-r {
            right: 9em;
          }
          
          .hand-l {
            left: 6em;
          }
          
          .hand-r {
            right: 6em;
          }
          
          .paw-l {
            left: 8em;
            top: 28em;
          }
          
          .paw-r {
            right: 8em;
            top: 28em;
          }
        }
        
        @media screen and (max-width: 480px) {
          .panda-container {
            font-size: 10px;
            width: 95vw;
            height: 95vh;
          }
          
          .panda-form {
            width: 90vw;
            padding: 1em 1.5em;
          }
        }
      `}</style>
      
      <div className="panda-container">
        <form className="panda-form" onSubmit={handleSubmit}>
          {error && <div className="error-message">{error}</div>}
          <label htmlFor="username">Username:</label>
          <input
            ref={usernameRef}
            type="text"
            id="username"
            placeholder="Username here..."
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />
          <label htmlFor="email">Email:</label>
          <input
            ref={emailRef}
            type="email"
            id="email"
            placeholder="Email here..."
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <label htmlFor="password">Password:</label>
          <div style={{ position: 'relative' }}>
            <input
              ref={passwordRef}
              type={showPassword ? "text" : "password"}
              id="password"
              placeholder="Password here..."
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              minLength="8"
              required
              style={{ paddingRight: '2em' }}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              style={{
                position: 'absolute',
                right: '0.5em',
                top: '0.3em',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.8em',
                color: '#3f3554'
              }}
            >
              {showPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
          <label htmlFor="confirmPassword">Confirm Password:</label>
          <div style={{ position: 'relative' }}>
            <input
              ref={confirmPasswordRef}
              type={showConfirmPassword ? "text" : "password"}
              id="confirmPassword"
              placeholder="Confirm password..."
              value={formData.confirmPassword}
              onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
              required
              style={{ paddingRight: '2em' }}
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              style={{
                position: 'absolute',
                right: '0.5em',
                top: '0.3em',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '0.8em',
                color: '#3f3554'
              }}
            >
              {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
            </button>
          </div>
          <button type="submit" disabled={loading}>
            {loading ? 'Creating...' : 'Sign Up'}
          </button>
          <Link to="/login" className="auth-link">
            Already have an account? Sign in
          </Link>
        </form>
        
        <div className="ear-l"></div>
        <div className="ear-r"></div>
        <div className="panda-face">
          <div className="blush-l"></div>
          <div className="blush-r"></div>
          <div className="eye-l">
            <div ref={eyeLRef} className="eyeball-l"></div>
          </div>
          <div className="eye-r">
            <div ref={eyeRRef} className="eyeball-r"></div>
          </div>
          <div className="nose"></div>
          <div className="mouth"></div>
        </div>
        <div ref={handLRef} className="hand-l"></div>
        <div ref={handRRef} className="hand-r"></div>
        <div className="paw-l"></div>
        <div className="paw-r"></div>
      </div>
    </div>
  );
};

export default Register;