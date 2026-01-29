/**
 * Encryption Utility
 * Handles encryption/decryption for customer portal authentication
 * Uses DES encryption to match backend Encryption64.Encrypt/Decrypt
 * Implementation matches the old codebase: encryptByDES from commonHelpers.js
 */

/**
 * Authentication encryption key (matches authEncryptDecryptKey from old codebase)
 * This key is used for encrypting username and password during login
 */
export const authEncryptDecryptKey = '20SA16ED';

// Lazy-loaded CryptoJS instance
let CryptoJS: typeof import('crypto-js') | null = null;

/**
 * Load CryptoJS dynamically (works better with Vite's ESM handling)
 */
async function getCryptoJS(): Promise<typeof import('crypto-js')> {
  if (!CryptoJS) {
    // Dynamic import for better Vite compatibility
    const module = await import('crypto-js');
    CryptoJS = module.default || module;
  }
  return CryptoJS;
}

/**
 * Encrypt data using DES encryption (matches backend Encryption64.Encrypt)
 * Implementation matches the old codebase exactly:
 * - Uses CryptoJS.DES.encrypt with CBC mode and PKCS7 padding
 * - Key and IV are both derived from the input key using SHA1
 * 
 * @param message - Plain text to encrypt
 * @param key - Encryption key (defaults to authEncryptDecryptKey)
 * @returns Encrypted string (Base64 encoded)
 */
export async function encryptByDES(message: string, key: string = authEncryptDecryptKey): Promise<string> {
  if (!message) return '';
  
  try {
    const crypto = await getCryptoJS();
    
    // Parse key as UTF-8
    let keyHex = crypto.enc.Utf8.parse(key);
    let ivHex = crypto.enc.Utf8.parse(key);
    
    // Hash key and IV using SHA1 (matches old implementation)
    keyHex = crypto.SHA1(keyHex) as typeof keyHex;
    ivHex = crypto.SHA1(ivHex) as typeof ivHex;
    
    // Encrypt using DES with CBC mode and PKCS7 padding
    const encrypted = crypto.DES.encrypt(message, keyHex, {
      mode: crypto.mode.CBC,
      iv: ivHex,
      padding: crypto.pad.Pkcs7,
    });
    
    return encrypted.toString();
  } catch (error) {
    // Silently fail - return empty string on encryption error
    return '';
  }
}

/**
 * Decrypt data using DES decryption (matches backend Encryption64.Decrypt)
 * Implementation matches the old codebase exactly:
 * - Uses CryptoJS.DES.decrypt with CBC mode and PKCS7 padding
 * - Key and IV are both derived from the input key using SHA1
 * 
 * @param message - Encrypted string (Base64 encoded)
 * @param key - Decryption key (defaults to authEncryptDecryptKey)
 * @returns Decrypted plain text
 */
export async function decryptByDES(message: string, key: string = authEncryptDecryptKey): Promise<string> {
  if (!message) return '';
  
  try {
    const crypto = await getCryptoJS();
    
    // Parse key as UTF-8
    let keyHex = crypto.enc.Utf8.parse(key);
    let ivHex = crypto.enc.Utf8.parse(key);
    
    // Hash key and IV using SHA1 (matches old implementation)
    keyHex = crypto.SHA1(keyHex) as typeof keyHex;
    ivHex = crypto.SHA1(ivHex) as typeof ivHex;
    
    // Decrypt using DES with CBC mode and PKCS7 padding
    const decrypted = crypto.DES.decrypt(message, keyHex, {
      mode: crypto.mode.CBC,
      iv: ivHex,
      padding: crypto.pad.Pkcs7,
    });
    
    return decrypted.toString(crypto.enc.Utf8);
  } catch (error) {
    // Silently fail - return empty string on decryption error
    return '';
  }
}
