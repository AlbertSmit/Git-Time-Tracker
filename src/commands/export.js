const entries = require('../entries');
const config = require('../config');

function run(args) {
  const filter = args[0] || null;
  
  let entriesList;
  if (filter) {
    if (filter !== 'work' && filter !== 'private') {
      console.log(`Invalid filter: ${filter}. Use 'work' or 'private'.`);
      process.exit(1);
    }
    entriesList = entries.filterEntries(filter);
  } else {
    entriesList = entries.loadEntries();
  }
  
  console.log(JSON.stringify(entriesList, null, 2));
}

module.exports = {
  run
};
