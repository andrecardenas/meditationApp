// SIGN UP SCREEN
// Fields: username, email, password. A "Sign Up" button and a link to Login.
// Validation errors are shown inline and in a red error banner.
import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, KeyboardAvoidingView, Platform } from 'react-native';
import { Link, useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { validateSignup } from '../utils/validation';
import Logo from '../components/Logo';
import FormInput from '../components/FormInput';
import PrimaryButton from '../components/PrimaryButton';
import ErrorBanner from '../components/ErrorBanner';

export default function SignupScreen() {
  const router = useRouter();
  const { signup } = useAuth();
  const { colors } = useTheme();

  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fieldErrors, setFieldErrors] = useState({});
  const [formError, setFormError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSignup = async () => {
    setFormError('');
    const errors = validateSignup({ username, email, password });
    setFieldErrors(errors);

    if (Object.keys(errors).length > 0) {
      setFormError('Sign up failed. Please fix the highlighted fields.');
      return;
    }

    setSubmitting(true);
    try {
      await signup({ username, email, password });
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
          <Text style={[styles.subtitle, { color: colors.muted }]}>
            Create your account and start your first calm moment.
          </Text>
        </View>

        <Text style={[styles.heading, { color: colors.text }]}>Sign Up</Text>

        <ErrorBanner message={formError} />

        <FormInput
          label="Username"
          placeholder="e.g. andre"
          value={username}
          onChangeText={setUsername}
          autoCapitalize="none"
          error={fieldErrors.username}
          testID="signup-username"
        />
        <FormInput
          label="Email"
          placeholder="you@example.com"
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
          error={fieldErrors.email}
          testID="signup-email"
        />
        <FormInput
          label="Password"
          placeholder="At least 6 characters"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
          error={fieldErrors.password}
          testID="signup-password"
        />

        <PrimaryButton title="Sign Up" onPress={handleSignup} loading={submitting} testID="signup-button" />

        <View style={styles.footer}>
          <Text style={{ color: colors.muted }}>Already have an account? </Text>
          <Link href="/login" replace style={[styles.link, { color: colors.primary }]}>
            Log in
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
