# 💰 Gerador de Carteiras Bitcoin (Testnet)

Este projeto foi desenvolvido como parte do curso de **Fundamentos da Blockchain** da **DIO (Digital Innovation One)**, sob a orientação do professor **Cassiano**.

## 🎯 Objetivo

O objetivo deste projeto é criar um gerador simples de carteiras Bitcoin (HD Wallet) compatível com a rede de testes (Testnet), utilizando Node.js e bibliotecas de criptografia padrão.

## 🚀 Funcionalidades

- Geração de endereços Bitcoin P2PKH (Legacy) para Testnet.
- Criação de chaves privadas (WIF).
- Geração de Seed Mnemonic (12 palavras) compatível com BIP-39.
- Validação automática da seed gerada.
- Interface de console amigável e colorida.

## 🛠️ Tecnologias Utilizadas

- **Node.js**: Ambiente de execução.
- **bip39**: Para geração e validação de mnemonics.
- **bip32**: Para derivação de chaves (Hierarchical Deterministic Wallets).
- **bitcoinjs-lib**: Biblioteca principal para operações com Bitcoin.
- **chalk**: Para estilização do terminal.

## 📋 Pré-requisitos

Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em sua máquina.

## 🔧 Instalação

1. Clone o repositório ou baixe os arquivos.
2. Abra o terminal na pasta do projeto.
3. Instale as dependências executando:

```bash
npm install
```

## ▶️ Execução

Para gerar uma nova carteira, execute o seguinte comando no terminal:

```bash
node src/createWallet.js
```

O resultado será exibido no console com o endereço gerado, a chave privada e a seed mnemonic.

---
**Nota**: Este gerador é configurado para a **Testnet**. Não envie Bitcoins reais para os endereços gerados, pois eles serão perdidos permanentemente. Use apenas *faucets* de Testnet para testes.
