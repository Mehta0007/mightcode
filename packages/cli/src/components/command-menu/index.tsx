import { COMMANDS } from "./commands";


 const MAX_VISIBLE_ITEMS = 8

 const COMMAND_COL_WIDTH = Math.max(...COMMANDS.map((cmd) => cmd.name.length)) + 4;