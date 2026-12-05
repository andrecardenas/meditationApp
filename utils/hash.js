// Passwords are never stored in plain text: we keep a SHA-256 hash instead.
import * as Crypto from 'expo-crypto';

export function hashPassword(password) {
  return Crypto.digestStringAsync(Crypto.CryptoDigestAlgorithm.SHA256, password);
}
