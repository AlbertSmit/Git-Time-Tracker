# Git Time Tracker

A global git hook for tracking time spent on commits. Automatically tracks when you make commits and how much time has passed since your last commit.

## Features

- **Automatic tracking**: Records time between commits automatically via git hooks
- **Categorization**: Label entries as "work" or "private"
- **CLI interface**: Simple `gtt` command to view and export your data
- **JSON export**: Export your time tracking data for analysis
- **Persistent storage**: All data stored locally in `~/.git-time-tracker/`

## Installation

```bash
cd ~/.git-time-tracker
npm install
npm link
```

This makes the `gtt` command available globally.

## Usage

### Track a commit

Just use git as normal. The time since your last commit is automatically tracked and stored.

### View entries

```bash
gtt list           # Show all tracked entries
gtt list work      # Show only work entries
gtt list private   # Show only private entries
```

### Export data

```bash
gtt export         # Export all entries as JSON
gtt export work    # Export work entries only
gtt export private # Export private entries only
gtt export --pretty  # Format JSON output
```

### Check status

```bash
gtt status         # Show configuration and statistics
```

### Get help

```bash
gtt help           # Show help message
```

## Configuration

Configuration is stored in `config.json`. The following options are available:

- `defaultCategory`: Default category for new entries ("work" or "private")
- Time entries are stored in `entries.json`

## Data Storage

All data is stored in `~/.git-time-tracker/`:

- `entries.json`: All time tracking entries
- `config.json`: Configuration settings
- `data/`: Additional data storage

## License

MIT License
