import { Client } from "@ston-fi/sdk";

import { stonApiClient } from "./ston-api-client";

export const sdkClient = new Client({
  endpoint: process.env.TON_API_URL ?? "https://toncenter.com/api/v2/jsonRPC",
  apiKey: process.env.TON_API_KEY,
  stonApiClient,
});
