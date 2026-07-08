const blockchain = require("./blockchainService");

async function test() {
    try {
console.log("Private Key Length:", process.env.PRIVATE_KEY.length);
console.log("Starts with 0x:", process.env.PRIVATE_KEY.startsWith("0x"));
        const hash = "TEST123456789";

        const txHash = await blockchain.storeHash(hash);

        console.log("Transaction Hash:");
        console.log(txHash);

        const verified = await blockchain.verifyHash(hash);

        console.log("Verified:", verified);

    } catch (err) {

        console.error(err);

    }
}

test();