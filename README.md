# Steammich

A Node.js tool that automatically uploads Steam screenshots to [Immich](https://immich.app/), a self-hosted photo and video backup solution.

## Installation

1. Clone the repository:
```bash
git clone https://github.com/uwx/steammich.git
cd steammich
```

2. Install dependencies:
```bash
pnpm install
```

3. Set up environment variables:
```bash
# Create a .env file in the project root
STEAM_PATH=/path/to/your/steam/installation
```

4. Login with the Immich CLI (`pnpm dlx @immich/cli login <url> <key>`)

## Usage

### Basic Usage

Run the tool to upload all Steam screenshots:

```bash
pnpm dlx tsx src/index.ts
```

## Future Features

- Upload videos captured with Steam Recording
- Maybe support more file types

## License

AGPL