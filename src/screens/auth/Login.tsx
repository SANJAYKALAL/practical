import {
  View,
  Text,
  ImageBackground,
  Image,
  TextInput,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import React from 'react';
import SvgIndex from '../../assets/svgIndex';
import { styles } from './login.style';
import useLogin from './useLogin';

const Login = () => {
  const {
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
  } = useLogin();
  return (
    <View style={styles.container}>
      <StatusBar
        barStyle={'dark-content'}
        translucent
        backgroundColor="transparent"
      />
      <ImageBackground
        source={require('../../assets/images/backgroundImage.png')}
        style={styles.bgImage}
      >
        <Text style={styles.logoText}>Pliē</Text>

        <Image
          source={require('../../assets/images/gallery.png')}
          style={styles.galleryIcon}
        />
      </ImageBackground>

      <Text style={styles.label}>Email</Text>
      <TextInput
        placeholder="Enter Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />
      {emailError && <Text style={styles.error}>Email is Required</Text>}
      <Text style={styles.label}>Password</Text>
      <View style={styles.passwordContainer}>
        <TextInput
          placeholder="Enter password"
          style={styles.passwordInput}
          value={password}
          onChangeText={setPassword}
          secureTextEntry={secure}
        />
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => setSecure(!secure)}
        >
          <SvgIndex.eye />
        </TouchableOpacity>
      </View>
      {passwordError && <Text style={styles.error}>Password is Required</Text>}

      <TouchableOpacity activeOpacity={0.7}>
        <Text style={styles.forgotText}>Forgot Password?</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.signInBtn}
        activeOpacity={0.7}
        onPress={() => loginWithApi()}
      >
        <Text style={styles.signInText}>Sign In</Text>
      </TouchableOpacity>

      <Text style={styles.signupText}>
        Not a member? <Text style={styles.signupLink}>Sign Up Here</Text>
      </Text>

      <View style={styles.dividerWrapper}>
        <View style={styles.divider} />
        <Text style={styles.orText}>or Sign In with:</Text>
      </View>

      <View style={styles.socialContainer}>
        <TouchableOpacity>
          <Image
            source={require('../../assets/images/google.png')}
            style={styles.socialIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Image
            source={require('../../assets/images/apple.png')}
            style={styles.socialIcon}
          />
        </TouchableOpacity>
        <TouchableOpacity>
          <Image
            source={require('../../assets/images/facebook.png')}
            style={styles.socialIcon}
          />
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => navigation.navigate('bottomTabs')}
        activeOpacity={0.7}
      >
        <Text style={styles.guestText}>Enter as Guest</Text>
      </TouchableOpacity>
    </View>
  );
};

export default Login;
