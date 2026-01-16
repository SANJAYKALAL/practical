import { useNavigation } from '@react-navigation/native';
import axios from 'axios';
import { useState } from 'react';

const useLogin = () => {
  const navigation = useNavigation();

  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [emailError, setEmailError] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [password, setPassword] = useState('');

  const [secure, setSecure] = useState(false);

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const loginWithApi = async () => {
    if (!email) {
      setEmailError('Email is required');
      return;
    }
    if (!emailRegex.test(email)) {
      setEmailError('Enter a valid email address');
      return;
    }
    if (!password) {
      setPasswordError('Password is required');
      return;
    }

    setEmailError('');
    setPasswordError('');
    setLoading(true);

    try {
      const response = await axios.post(
        'http://3.7.81.243/projects/plie-api/public/api/login',
        {
          email: email,
          password: password,
        },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        },
      );

      console.log('Login Success:', response.data);
      navigation.navigate('bottomTabs');
    } catch (error: any) {
      if (error.response) {
        console.log('API Error:', error.response.data);
      } else {
        console.log('Network Error:', error.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return {
    navigation,
    setEmail,
    setPassword,
    password,
    email,
    loading,
    loginWithApi,
    emailError,
    passwordError,
    secure,
    setSecure,
  };
};

export default useLogin;
