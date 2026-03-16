"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const pumpswap_1 = require("./pumpswap");
const constants_1 = require("./constants");
const PumpSwapSDK_1 = require("./PumpSwapSDK");
const sdk = new PumpSwapSDK_1.default(constants_1.isMainnet ? "mainnet" : "devnet", "confirmed");
(0, pumpswap_1.pumpSwapBuy)(constants_1.keypair, constants_1.tokenMint, 0.001, sdk)
    .then(() => (0, pumpswap_1.pumpSwapSell)(constants_1.keypair, constants_1.tokenMint, 1, 6, sdk))
    .catch((e) => console.error("PumpSwap error:", e));
//# sourceMappingURL=index.js.map