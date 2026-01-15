const path = require('path');
const fs = require('fs');

const commands = {
  list: require('./commands/list'),
  export: require('./commands/export'),
  status: require('./commands/status')
};

function printHelp() {
  console.log(`
Usage: gtt <command>

Commands:
  list           Show all tracked entries
  list work      Show only work entries
  list private   Show only private entries
  export         Export all entries as JSON
  export work    Export work entries only
  export private Export private entries only
  status         Show current configuration and stats
  help           Show this help message

Examples:
  gtt list
  gtt list work
  gtt export --pretty
  gtt status
`);
}

function main() {
  const args = process.argv.slice(2);
  const command = args[0] || 'help';
  
  if (command === 'help' || command === '--help' || command === '-h') {
    printHelp();
    process.exit(0);
  }
  
  const commandModule = commands[command];
  
  if (!commandModule) {
    console.log(`Unknown command: ${command}`);
    console.log('Run "gtt help" for usage information.');
    process.exit(1);
  }
  
  const commandArgs = args.slice(1);
  
  try {
    commandModule.run(commandArgs);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

main();
