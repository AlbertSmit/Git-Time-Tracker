const path = require('path');
const fs = require('fs');
const { execSync } = require('child_process');
const config = require('../config');

function getGitRoot() {
  try {
    return execSync('git rev-parse --show-toplevel', { encoding: 'utf8' }).trim();
  } catch (error) {
    return null;
  }
}

function getRemoteUrl() {
  try {
    const remoteUrl = execSync('git remote get-url origin', { encoding: 'utf8' }).trim();
    return remoteUrl;
  } catch (error) {
    try {
      const remotes = execSync('git remote -v', { encoding: 'utf8' }).trim();
      const firstRemote = remotes.split('\n')[0];
      const urlMatch = firstRemote.match(/[^\t]+\t([^\(]+)/);
      if (urlMatch) {
        return urlMatch[1].trim();
      }
    } catch (e) {
      // ignore
    }
    return null;
  }
}

function printAddHelp() {
  console.log(`
Usage: gtt config add [alias]

Add the current repository to the configuration.

Options:
  --private    Mark repository as private (default is work)

Arguments:
  alias    Optional alias for this repository

Examples:
  gtt config add
  gtt config add --private
  gtt config add --private my-private-repo
`);
}

function printListHelp() {
  console.log(`
Usage: gtt config list

List all configured repositories and work patterns.

Examples:
  gtt config list
`);
}

function printHelp() {
  console.log(`
Usage: gtt config <command>

Commands:
  add     Add current repository to configuration
  list    List all configured repositories

Options:
  --private    Mark repository as private (default is work)

Examples:
  gtt config add
  gtt config add --private
  gtt config list
`);
}

function listConfig() {
  const cfg = config.loadConfig();

  console.log('Configured repositories:');

  const repos = Object.entries(cfg.repo_aliases);
  if (repos.length === 0) {
    console.log('  (none)');
  } else {
    const maxAlias = repos.reduce((max, [url, alias]) => Math.max(max, alias.length), 0);
    for (const [remoteUrl, alias] of repos) {
      const isWork = config.isWorkRepo(remoteUrl);
      const type = isWork ? 'work' : 'private';
      const paddedAlias = alias.padEnd(maxAlias);
      console.log(`  ${paddedAlias}  ${type}    ${remoteUrl}`);
    }
  }

  console.log('\nWork repo patterns:');
  if (cfg.work_repos.length === 0) {
    console.log('  (none)');
  } else {
    for (const pattern of cfg.work_repos) {
      console.log(`  ${pattern}`);
    }
  }
}

function run(args) {
  if (args[0] === 'help' || args[0] === '--help' || args[0] === '-h') {
    if (args[1] === 'list') {
      printListHelp();
      return;
    }
    if (args[1] === 'add') {
      printAddHelp();
      return;
    }
    printHelp();
    return;
  }

  const subcommand = args[0];

  if (subcommand === 'list') {
    listConfig();
    return;
  }

  if (subcommand === 'add') {
    args = args.slice(1);
  }

  const isPrivate = args.includes('--private');
  const filteredArgs = args.filter(arg => arg !== '--private');

  let alias = filteredArgs[0];

  const gitRoot = getGitRoot();

  if (!gitRoot) {
    console.log('Error: Not in a git repository.');
    process.exit(1);
  }

  const remoteUrl = getRemoteUrl();

  if (!remoteUrl) {
    console.log('Error: No remote origin found. Please add a remote origin first.');
    process.exit(1);
  }

  const currentConfig = config.loadConfig();

  if (currentConfig.repo_aliases[remoteUrl]) {
    console.log(`Repository already configured with alias: ${currentConfig.repo_aliases[remoteUrl]}`);
    console.log(`Remote: ${remoteUrl}`);
    console.log(`Path: ${gitRoot}`);
    process.exit(1);
  }

  if (alias) {
    config.setRepoAlias(remoteUrl, alias);
    console.log(`Added repository with alias "${alias}"${isPrivate ? ' (private)' : ' (work)'}:`);
  } else {
    const defaultAlias = path.basename(gitRoot);
    config.setRepoAlias(remoteUrl, defaultAlias);
    console.log(`Added repository with default alias "${defaultAlias}"${isPrivate ? ' (private)' : ' (work)'}:`);
  }

  if (!isPrivate) {
    config.addWorkRepo(remoteUrl);
    console.log(`  Marked as work repository`);
  }

  console.log(`  Remote: ${remoteUrl}`);
  console.log(`  Path: ${gitRoot}`);
}

module.exports = { run };
