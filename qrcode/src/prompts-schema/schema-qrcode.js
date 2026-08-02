import chalk from "chalk";

const schemaQRCode = [
  {
    name: "link",
    description: chalk.yellow.bold("Digite o link para gerar o QR CODE"),
  },
  {
    name: "type",
    description: chalk.yellow.bold(
      "Escolha entre o tipo de QR CODE (1 - NORMAL ou (2 - TERMINAL",
    ),
    pattern: /^[1-2]+$/,
    message: chalk.red.bold.italic("Escolha apenas entre 1 e 2"),
    required: true,
  },
];

export default schemaQRCode;
