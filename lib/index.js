import './Utils/long-safe.js';
import makeWASocket from './Socket/index.js';
import chalk from "chalk";
console.log(chalk.hex("#00c2ff")(`
 ___ ____    _      __     ____   ___     ___  
|_ _/ ___|  / \     \ \   / /\ \ / / |   / _ \ 
 | | |  _  / _ \ ____\ \ / /  \ V /| |  | | | |
 | | |_| |/ ___ \_____\ V /    | | | |__| |_| |
|___\____/_/   \_\     \_/     |_| |_____\___/ 
                                               
`));

console.log(chalk.hex("#00c2ff")("Iga — a Baileys-based WhatsApp Web library\n"));
console.log(chalk.gray("Stay updated with the latest Iga Official & Baileys news:"));
console.log(chalk.cyan("https://whatsapp.com/channel/0029Vb9BMJJDOQIYyKVTB60i\n"));
export * from '../WAProto/index.js';
export * from './Utils/index.js';
export * from './Types/index.js';
export * from './Defaults/index.js';
export * from './WABinary/index.js';
export * from './WAM/index.js';
export * from './WAUSync/index.js';
export * from './Store/index.js';
export { makeWASocket };
export default makeWASocket;