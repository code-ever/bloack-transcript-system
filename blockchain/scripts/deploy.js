async function main() {
    const Transcript = await ethers.getContractFactory("TranscriptVerification");

    const contract = await Transcript.deploy();

    await contract.deployed();

    console.log("Contract deployed to:", contract.address);
}

main()
    .then(() => process.exit(0))
    .catch((error) => {
        console.error(error);
        process.exit(1);
    });