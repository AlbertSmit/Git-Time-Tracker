const fs = require('fs');
const path = require('path');

const DATA_DIR = path.join(__dirname, '..', 'data');
const CONFIG_PATH = path.join(DATA_DIR, 'config.json');

const defaultConfig = {
  work_repos: [],
  repo_aliases: {}
};

function loadConfig() {
  try {
    if (!fs.existsSync(CONFIG_PATH)) {
      fs.writeFileSync(CONFIG_PATH, JSON.stringify(defaultConfig, null, 2));
      return { ...defaultConfig };
    }
    const content = fs.readFileSync(CONFIG_PATH, 'utf8');
    if (!content.trim()) {
      return { ...defaultConfig };
    }
    return JSON.parse(content);
  } catch (error) {
    console.error('Error loading config:', error.message);
    return { ...defaultConfig };
  }
}

function saveConfig(config) {
  try {
    fs.writeFileSync(CONFIG_PATH, JSON.stringify(config, null, 2));
  } catch (error) {
    console.error('Error saving config:', error.message);
    throw error;
  }
}

function addWorkRepo(pattern) {
  const config = loadConfig();
  if (!config.work_repos.includes(pattern)) {
    config.work_repos.push(pattern);
    saveConfig(config);
    return true;
  }
  return false;
}

function removeWorkRepo(pattern) {
  const config = loadConfig();
  const index = config.work_repos.indexOf(pattern);
  if (index > -1) {
    config.work_repos.splice(index, 1);
    saveConfig(config);
    return true;
  }
  return false;
}

function setRepoAlias(remoteUrl, alias) {
  const config = loadConfig();
  config.repo_aliases[remoteUrl] = alias;
  saveConfig(config);
}

function isWorkRepo(remoteUrl) {
  const config = loadConfig();
  return config.work_repos.some(pattern => remoteUrl.includes(pattern));
}

module.exports = {
  loadConfig,
  saveConfig,
  addWorkRepo,
  removeWorkRepo,
  setRepoAlias,
  isWorkRepo,
  CONFIG_PATH
};
