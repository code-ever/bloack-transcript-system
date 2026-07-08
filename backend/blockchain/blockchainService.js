const contract = require("./contract");

exports.storeHash = async (hash) => {

    const tx = await contract.storeHash(hash);

    await tx.wait();

    return tx.hash;

};

exports.verifyHash = async (hash) => {

    return await contract.verifyHash(hash);

};

