// auth.js
// Offline password manager authentication and encryption logic

// --- UTILITIES ---

// Convert string to ArrayBuffer
function strToBuf(str) {
  return new TextEncoder().encode(str);
}

// Convert ArrayBuffer to Base64
function bufToBase64(buf) {
  return btoa(String.fromCharCode(...new Uint8Array(buf)));
}

// Convert Base64 to ArrayBuffer
function base64ToBuf(base64) {
  return Uint8Array.from(atob(base64), c => c.charCodeAt(0));
}

// Generate random salt
function generateSalt() {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  return bufToBase64(salt);
}

// --- MASTER PASSWORD SETUP ---

export async function setupMasterPassword(password) {
  const salt = generateSalt();

  // Derive AES key from password + salt
  const key = await deriveKey(password, salt);

  // Create a small test string to verify password later
  const testData = "Locksy test";

  const encryptedTest = await encryptData(testData, key);

  // Store salt and test data in localStorage
  localStorage.setItem("vault_salt", salt);
  localStorage.setItem("vault_test", encryptedTest);

  return true;
}

// --- LOGIN WITH MASTER PASSWORD ---

export async function loginMasterPassword(password) {
  const salt = localStorage.getItem("vault_salt");
  const encryptedTest = localStorage.getItem("vault_test");

  if (!salt || !encryptedTest) {
    throw new Error("No vault found. Please set up your master password first.");
  }

  const key = await deriveKey(password, salt);

  try {
    const decrypted = await decryptData(encryptedTest, key);
    if (decrypted !== "Locksy test") {
      throw new Error("Incorrect master password");
    }
    // Login success, return derived key for vault encryption/decryption
    return key;
  } catch (err) {
    throw new Error("Incorrect master password");
  }
}

// --- KEY DERIVATION (PBKDF2) ---

async function deriveKey(password, saltBase64) {
  const salt = base64ToBuf(saltBase64);

  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    strToBuf(password),
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );

  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: salt,
      iterations: 100000,
      hash: "SHA-256"
    },
    keyMaterial,
    { name: "AES-GCM", length: 256 },
    false,
    ["encrypt", "decrypt"]
  );

  return key;
}

// --- ENCRYPT / DECRYPT DATA ---

export async function encryptData(plainText, key) {
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const encrypted = await crypto.subtle.encrypt(
    { name: "AES-GCM", iv },
    key,
    strToBuf(plainText)
  );

  // Store iv + ciphertext together
  const buffer = new Uint8Array(iv.byteLength + encrypted.byteLength);
  buffer.set(iv, 0);
  buffer.set(new Uint8Array(encrypted), iv.byteLength);

  return bufToBase64(buffer);
}

export async function decryptData(encryptedBase64, key) {
  const buffer = base64ToBuf(encryptedBase64);

  const iv = buffer.slice(0, 12);
  const data = buffer.slice(12);

  const decrypted = await crypto.subtle.decrypt(
    { name: "AES-GCM", iv },
    key,
    data
  );

  return new TextDecoder().decode(decrypted);
}
