const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');
const config = require('./config');
const entries = require('./entries');

const DATA_DIR = path.join(__dirname, '..', 'data');

function getRepoName() {
  try {
    const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
    
    if (!remoteUrl) {
      return path.basename(process.cwd());
    }

    const conf = config.loadConfig();
    if (conf.repo_aliases && conf.repo_aliases[remoteUrl]) {
      return conf.repo_aliases[remoteUrl];
    }

    let repoName;
    if (remoteUrl.includes(':')) {
      const parts = remoteUrl.split(':');
      const lastPart = parts[parts.length - 1];
      repoName = lastPart.replace('.git', '').split('/').pop();
    } else if (remoteUrl.includes('/')) {
      const parts = remoteUrl.split('/');
      repoName = parts[parts.length - 1].replace('.git', '');
    } else {
      repoName = remoteUrl.replace('.git', '');
    }
    
    return repoName || path.basename(process.cwd());
  } catch (error) {
    return path.basename(process.cwd());
  }
}

function getBranchName() {
  try {
    return execSync('git rev-parse --abbrev-ref HEAD', { encoding: 'utf8' }).trim();
  } catch (error) {
    return 'unknown';
  }
}

function getCategory() {
  try {
    const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
    
    if (!remoteUrl) {
      return 'private';
    }
    
    return config.isWorkRepo(remoteUrl) ? 'work' : 'private';
  } catch (error) {
    return 'private';
  }
}

function trackCommit() {
  const timestamp = new Date().toISOString();
  const repo = getRepoName();
  const branch = getBranchName();
  const category = getCategory();
  
  const entry = {
    timestamp,
    repo,
    branch,
    category
  };
  
  entries.addEntry(entry);
  return entry;
}

function getStats() {
  const allEntries = entries.loadEntries();
  const workEntries = allEntries.filter(e => e.category === 'work');
  const privateEntries = allEntries.filter(e => e.category === 'private');
  
  return {
    total: allEntries.length,
    work: workEntries.length,
    private: privateEntries.length
  };
}

module.exports = {
  getRepoName,
  getBranchName,
  getCategory,
  trackCommit,
  getStats
};
