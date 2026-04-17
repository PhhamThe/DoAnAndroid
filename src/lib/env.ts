const DEFAULT_BASE_URL = 'http://192.168.1.129:8000';
const BASE_URL = process.env.EXPO_PUBLIC_BASE_URL ?? DEFAULT_BASE_URL;

if (!process.env.EXPO_PUBLIC_BASE_URL) {
  console.warn('[env] EXPO_PUBLIC_BASE_URL is not set, using default BASE_URL.');
}

export { BASE_URL };
