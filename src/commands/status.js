const config = require('../config');
const entries = require('../entries');
const colors = require('../utils/colors');

function run() {
  const conf = config.loadConfig();
  const stats = entries.loadEntries().length;
  const workStats = entries.filterEntries('work').length;
  const privateStats = entries.filterEntries('private').length;
  
  console.log(colors.bold('Git Time Tracker Status'));
  console.log(colors.dim('='.repeat(30)));
  console.log('');
  console.log('Config file: ' + colors.cyan(config.CONFIG_PATH));
  console.log('Entries file: ' + colors.cyan(config.ENTRIES_PATH || entries.ENTRIES_PATH));
  console.log('');
  console.log('Configuration:');
  console.log(JSON.stringify(conf, null, 2));
  console.log('');
  console.log('Statistics:');
  console.log(`  Total entries: ${stats}`);
  console.log(`  Work entries:  ${colors.green(workStats)}`);
  console.log(`  Private entries: ${colors.yellow(privateStats)}`);
  console.log('');
  console.log('Hooks path: ' + colors.cyan(getHooksPath()));
}

function getHooksPath() {
  try {
    const { execSync } = require('child_process');
    return execSync('git config --global core.hooksPath', { encoding: 'utf8' }).trim();
  } catch (error) {
    return 'Not set';
  }
}

module.exports = {
  run
};
