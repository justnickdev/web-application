import { hmac } from "@noble/hashes/hmac.js";
import { sha3_256 } from "@noble/hashes/sha3.js";
import { bytesToHex, randomBytes, utf8ToBytes } from "@noble/hashes/utils.js";

export const generateKey = () => bytesToHex(randomBytes(32));
export const generateHmac = (key: string, message: string) => {
  return bytesToHex(hmac(sha3_256, utf8ToBytes(key), utf8ToBytes(message)));
};
