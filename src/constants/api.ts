const configuredApiUrl = process.env.EXPO_PUBLIC_API_URL;
const trimmedApiUrl = configuredApiUrl?.trim();

if (!trimmedApiUrl) {
  throw new Error(
    "EXPO_PUBLIC_API_URL is required. Set it in the project .env file.",
  );
}

export const API_BASE_URL = trimmedApiUrl.replace(/\/+$/, "");
