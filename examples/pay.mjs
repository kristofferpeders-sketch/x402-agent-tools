// Pays for one x402 call with your own wallet. No keys in this repo.
import { x402Client, wrapFetchWithPayment } from "@x402/fetch";
import { registerExactEvmScheme } from "@x402/evm/exact/client";
import { privateKeyToAccount } from "viem/accounts";

const url = process.argv[2];
if (!url || !process.env.PRIVATE_KEY) {
  console.error('usage: PRIVATE_KEY=0x... node pay.mjs "<endpoint url with query>"');
  process.exit(1);
}
const client = new x402Client();
registerExactEvmScheme(client, { signer: privateKeyToAccount(process.env.PRIVATE_KEY) });
const fetchPaid = wrapFetchWithPayment(fetch, client);
const res = await fetchPaid(url);
console.log(res.status, await res.text());
