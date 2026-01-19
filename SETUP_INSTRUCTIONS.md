# How to Run Chibi Generator in Your Browser

## Prerequisites

### Step 1: Install Node.js (if not already installed)

1. **Download Node.js:**
   - Go to https://nodejs.org/
   - Download the **LTS version** (Long Term Support) - this is the recommended version
   - The installer includes both Node.js and npm (Node Package Manager)

2. **Install Node.js:**
   - Run the downloaded installer (.msi file)
   - Follow the installation wizard (click "Next" through the steps)
   - Make sure "Add to PATH" is checked (it usually is by default)
   - Complete the installation

3. **Verify Installation:**
   - Open a **new** PowerShell or Command Prompt window
   - Type: `node --version` and press Enter
   - Type: `npm --version` and press Enter
   - You should see version numbers (like v18.17.0 and 9.6.7)

## Step 2: Install Project Dependencies

1. **Open PowerShell or Command Prompt in the project folder:**
   - Navigate to: `C:\Users\johar\OneDrive\muskan.cursor`
   - Or right-click in the folder and select "Open in Terminal" or "Open PowerShell window here"

2. **Install dependencies:**
   ```bash
   npm install
   ```
   
   This will install all required packages (Next.js, React, etc.)
   - Wait for it to complete (may take 1-2 minutes)
   - You'll see a message when it's done

## Step 3: Run the Development Server

1. **Start the server:**
   ```bash
   npm run dev
   ```

2. **Wait for the server to start:**
   - You'll see a message like: "Ready on http://localhost:3000"
   - The server is now running!

## Step 4: Open in Browser

1. **Open your web browser** (Chrome, Firefox, Edge, etc.)

2. **Navigate to:**
   ```
   http://localhost:3000
   ```

3. **You should now see the Chibi Generator app!** 🎉

## Troubleshooting

### If you see "node is not recognized":
- Node.js is not installed or not in your PATH
- Install Node.js from https://nodejs.org/
- Restart your terminal/PowerShell window after installation

### If you see "npm is not recognized":
- npm comes with Node.js, so install Node.js first
- Restart your terminal after installation

### If port 3000 is already in use:
- Stop other applications using port 3000
- Or the app will automatically try the next available port (3001, 3002, etc.)
- Check the terminal message for the actual port number

### If dependencies fail to install:
- Make sure you're connected to the internet
- Try: `npm install --legacy-peer-deps`
- Or: `npm cache clean --force` then `npm install`

## To Stop the Server

- Press `Ctrl + C` in the terminal where the server is running
- Or close the terminal window

## Next Time You Want to Run It

1. Open terminal in the project folder
2. Run: `npm run dev`
3. Open http://localhost:3000 in your browser

That's it! No need to run `npm install` again unless you add new dependencies.
