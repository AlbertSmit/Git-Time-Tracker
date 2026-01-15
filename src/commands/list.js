const entries = require('../entries');
const colors = require('../utils/colors');

function formatTimestamp(isoString) {
  const date = new Date(isoString);
  return date.toISOString().replace('T', ' ').substring(0, 19);
}

function formatCategory(category) {
  if (category === 'work') {
    return colors.green(category.padEnd(7));
  }
  return colors.yellow(category.padEnd(7));
}

function run(args) {
  const filter = args[0] || null;
  
  let entriesList;
  if (filter) {
    if (filter !== 'work' && filter !== 'private') {
      console.log(`Invalid filter: ${filter}. Use 'work' or 'private'.`);
      process.exit(1);
    }
    entriesList = entries.getRecentEntriesByFilter(filter, 100);
  } else {
    entriesList = entries.getRecentEntries(100);
  }
  
  if (entriesList.length === 0) {
    console.log('No entries found.');
    return;
  }
  
  console.log(colors.dim('Timestamp'.padEnd(20)) + ' | ' + 
              'Category'.padEnd(7) + ' | ' + 
              'Repo'.padEnd(15) + ' | ' + 
              'Branch');
  console.log(colors.dim('-'.repeat(20) + '-+-' + '-'.repeat(7) + '-+-' + '-'.repeat(15) + '-+-' + '-'.repeat(30)));
  
  entriesList.forEach(entry => {
    const timestamp = colors.dim(formatTimestamp(entry.timestamp).padEnd(20));
    const category = formatCategory(entry.category);
    const repo = entry.repo.padEnd(15).substring(0, 15);
    const branch = entry.branch;
    console.log(`${timestamp} | ${category} | ${repo} | ${branch}`);
  });
}

module.exports = {
  run
};
