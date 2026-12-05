// LOGIN SCREEN
// Fields: email and password. A "Log In" button, a "Sign Up" button and a sign-up link.
// Wrong credentials show a red error banner.
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { validateLogin } from '../utils/validation';
import Logo from '../components/Logo';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';
import ErrorBanner from '../components/ErrorBanner';

export default function LoginScreen() {
  const router = useRouter();
  const { login } = useAuth();
  const { colors } = useTheme();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleLogin = async () => {
    setFormError('');
    const errors = validateLogin({ email, password });
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setFormError('Login failed. Please fill in your email and password.');
      return;
    }

    setSubmitting(true);
    try {
      await login({ email, password });
      router.replace('/home');
    } catch (error) {
      setFormError(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.header}>
          <Logo size="large" />
          <Text style={[styles.subtitle, { color: colors.muted }]}>Welcome back. Take a breath and log in.</Text>
        </View>

        <Text style={[styles.heading, { color: colors.text }]}>Log In</Text>

        <ErrorBanner message={formError} />

        <FormInput
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          error={fieldErrors.email}
          testID="login-email"
        />
        <FormInput
          label="Password"
          placeholder="Your password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={fieldErrors.password}
          testID="login-password"
        />

        <PrimaryButton title="Log In" onPress={handleLogin} loading={submitting} testID="login-button" />
        <PrimaryButton
          title="Sign Up"
          variant="outline"
          onPress={() => router.replace('/signup')}
          testID="login-signup-button"
        />

        <View style={styles.footer}>
          <Text style={{ color: colors.muted }}>Don't have an account? </Text>
          <Link href="/signup" replace style={[styles.link, { color: colors.primary }]}>
            Sign up
          </Link>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, justifyContent: 'center', padding: 24, maxWidth: 480, width: '100%', alignSelf: 'center' },
  header: { alignItems: 'center', marginBottom: 28 },
  subtitle: { marginTop: 10, textAlign: 'center', fontSize: 14 },
  heading: { fontSize: 24, fontWeight: '700', marginBottom: 16 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 20 },
  link: { fontWeight: '700' },
});
