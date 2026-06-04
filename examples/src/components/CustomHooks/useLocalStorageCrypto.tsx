/* eslint-disable @typescript-eslint/no-explicit-any */
import AES from 'crypto-js/aes';
import Utf8 from 'crypto-js/enc-utf8';

const useLocalStorageCrypto = () => {
  const secretKey = import.meta.env.VITE_LOCALSTORAGE_CRYPTO_KEY;

  const encryptAndStore = (key: string, data: any) => {
    try {
      const stringfiedData = JSON.stringify(data);
      const cipher = AES.encrypt(stringfiedData, secretKey);
      const ciphertext = cipher.toString();
      localStorage.setItem(key, ciphertext);
    } catch (error) {
      localStorage.removeItem(key);
      console.error(error);
    }
  };

  // Retrieve and decrypt data from local storage
  const retrieveAndDecrypt = (key: string) => {
    const ciphertext = localStorage.getItem(key);
    if (!ciphertext) return null;

    try {
      const bytes = AES.decrypt(ciphertext, secretKey);
      const decryptedData = JSON.parse(bytes.toString(Utf8));
      return decryptedData;
    } catch (error) {
      // If decryption or parsing fails, remove the item from local storage
      localStorage.removeItem(key);
      console.error(
        `Failed to decrypt or parse the data for key "${key}". The item has been removed from local storage.`
      );
      return null;
    }
  };

  return { encryptAndStore, retrieveAndDecrypt };
};

export default useLocalStorageCrypto;
