//importando as dependencias
const bip32 = require('bip32');
const bip39 = require('bip39');
const bitcoin = require('bitcoinjs-lib');
const chalk = require('chalk');

//definindo a rede
//testnet = rede de teste
//bitcoin = rede principal
const network = bitcoin.networks.testnet;

//derivação de carteira HD
//1 = testnet
//0 = mainnet
const path = "m/44'/1'/0'/0";

//criando o mnemonic para a seed (palavras de senha)
let mnemonic = bip39.generateMnemonic();
const seed = bip39.mnemonicToSeedSync(mnemonic);

//criando a raiz da carteira
let root = bip32.fromSeed(seed, network);

//criando a conta - par pvt-pub keys
let account = root.derivePath(path);
let node = account.derive(0).derive(0);

//criando o endereço
let btcAddress = bitcoin.payments.p2pkh({
    pubkey: node.publicKey,
    network: network,
}).address;

console.clear();
console.log(chalk.black.bgYellow.bold("--------------------------------------------------"));
console.log(chalk.black.bgYellow.bold("|          CARTEIRA GERADA COM SUCESSO!          |"));
console.log(chalk.black.bgYellow.bold("--------------------------------------------------"));
console.log("");
console.log(chalk.green.bold("Endereço: "), chalk.whiteBright(btcAddress));
console.log(chalk.cyan.bold("Chave Privada: "), chalk.whiteBright(node.toWIF()));
console.log("");
console.log(chalk.blue.bold("Seed (Mnemonic):"));
console.log(chalk.yellow(mnemonic));
console.log("");
console.log(chalk.magenta.bold("--------------------------------------------------"));
console.log(chalk.magenta.bold("Info da Rede: "), network === bitcoin.networks.testnet ? chalk.green("Maldita Testnet 💀") : chalk.red("Bitcoin Mainnet 🤑"));
console.log(chalk.magenta.bold("Mnemonic Válido: "), bip39.validateMnemonic(mnemonic) ? chalk.green("Sim") : chalk.red("Não"));
console.log(chalk.magenta.bold("--------------------------------------------------"));
console.log("");
