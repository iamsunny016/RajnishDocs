export interface ShortcutItem {
  keys: string;
  desc: string;
}

export interface ContentBlock {
  type: 'p' | 'ul' | 'ol' | 'remember' | 'dontworry' | 'trythis' | 'mactip' | 'code' | 'shortcuts';
  text?: string;
  items?: string[];
  code?: string;
  language?: string;
  shortcutsList?: ShortcutItem[];
}

export interface Lesson {
  id: string;
  title: string;
  readingTime: string;
  content: ContentBlock[];
}

export interface Course {
  id: string;
  name: string;
  emoji: string;
  shortDesc: string;
  lessonCount: number;
  difficulty: 'Beginner' | 'Intermediate';
  lessons: Lesson[];
}

export const coursesData: Course[] = [
  {
    id: "macbook-shortcuts",
    name: "MacBook Shortcuts",
    emoji: "⌨️",
    shortDesc: "Master every essential macOS keyboard shortcut to work faster and smarter.",
    lessonCount: 6,
    difficulty: "Beginner",
    lessons: [
      {
        id: "essential-system-shortcuts",
        title: "Essential System Shortcuts ⌘",
        readingTime: "6 min read",
        content: [
          {
            type: "p",
            text: "MacBook keyboard shortcuts are combinations of keys that let you perform tasks without touching the trackpad. Once you memorise these, your productivity will skyrocket 🚀. The main modifier keys are:"
          },
          {
            type: "ul",
            items: [
              "**⌘ (Command)** — the most-used modifier key on Mac",
              "**⌥ (Option / Alt)** — used for alternate actions",
              "**⌃ (Control)** — less common on Mac but still important",
              "**⇧ (Shift)** — adds uppercase or extends selections",
              "**fn (Function)** — activates the top-row special keys"
            ]
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + Space", desc: "Open Spotlight Search — find anything on your Mac instantly" },
              { keys: "⌘ + Q", desc: "Quit the current app completely" },
              { keys: "⌘ + W", desc: "Close the current window or tab" },
              { keys: "⌘ + H", desc: "Hide the current app (minimise to Dock invisibly)" },
              { keys: "⌘ + M", desc: "Minimise the current window to the Dock" },
              { keys: "⌘ + Tab", desc: "Switch between open apps (hold ⌘, tap Tab to cycle)" },
              { keys: "⌘ + `", desc: "Switch between open windows of the same app" },
              { keys: "⌘ + ,", desc: "Open Preferences/Settings for the current app" },
              { keys: "⌘ + N", desc: "Open a new window or document" },
              { keys: "⌘ + O", desc: "Open a file" },
              { keys: "⌘ + S", desc: "Save the current document" },
              { keys: "⌘ + ⇧ + S", desc: "Save As — save a copy of the document with a new name" },
              { keys: "⌘ + P", desc: "Print the current document or page" },
              { keys: "⌘ + Z", desc: "Undo the last action" },
              { keys: "⌘ + ⇧ + Z", desc: "Redo — undo the undo!" },
              { keys: "⌘ + A", desc: "Select All — select everything in the current view" },
              { keys: "⌘ + F", desc: "Find — search within the current document or page" },
              { keys: "⌘ + G", desc: "Find Next — jump to the next search result" },
              { keys: "⌘ + ⇧ + G", desc: "Find Previous — jump to the previous result" }
            ]
          },
          {
            type: "remember",
            text: "The ⌘ (Command) key is your best friend on a Mac. Almost every shortcut starts with it. Think of it as the 'do something' key!"
          },
          {
            type: "trythis",
            items: [
              "Press **⌘ + Space** to open Spotlight, then type 'Calculator' and press Enter.",
              "Press **⌘ + Tab** to switch between your open apps.",
              "Open a TextEdit document, type some text, then press **⌘ + Z** to undo."
            ]
          }
        ]
      },
      {
        id: "text-editing-shortcuts",
        title: "Text Editing Shortcuts ✍️",
        readingTime: "5 min read",
        content: [
          {
            type: "p",
            text: "Text editing shortcuts help you move around text, select words and lines, and manipulate content without ever leaving the keyboard. These work in almost every app — Mail, Notes, Safari, Word, and more."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + C", desc: "Copy the selected text or item" },
              { keys: "⌘ + X", desc: "Cut the selected text or item" },
              { keys: "⌘ + V", desc: "Paste what you copied or cut" },
              { keys: "⌘ + ⇧ + V", desc: "Paste and Match Style (pastes without original formatting)" },
              { keys: "⌥ + ←", desc: "Move cursor one word to the left" },
              { keys: "⌥ + →", desc: "Move cursor one word to the right" },
              { keys: "⌘ + ←", desc: "Move cursor to the beginning of the line" },
              { keys: "⌘ + →", desc: "Move cursor to the end of the line" },
              { keys: "⌘ + ↑", desc: "Move cursor to the very top of the document" },
              { keys: "⌘ + ↓", desc: "Move cursor to the very bottom of the document" },
              { keys: "⇧ + ←", desc: "Select one character to the left" },
              { keys: "⇧ + →", desc: "Select one character to the right" },
              { keys: "⌥ + ⇧ + ←", desc: "Select one word to the left" },
              { keys: "⌥ + ⇧ + →", desc: "Select one word to the right" },
              { keys: "⌘ + ⇧ + ←", desc: "Select from cursor to the beginning of the line" },
              { keys: "⌘ + ⇧ + →", desc: "Select from cursor to the end of the line" },
              { keys: "⌘ + ⇧ + ↑", desc: "Select from cursor to the top of the document" },
              { keys: "⌘ + ⇧ + ↓", desc: "Select from cursor to the bottom of the document" },
              { keys: "fn + Delete", desc: "Forward Delete — delete the character to the right of cursor" },
              { keys: "⌥ + Delete", desc: "Delete the entire word to the left of cursor" },
              { keys: "⌘ + Delete", desc: "Delete from cursor to the beginning of the line" }
            ]
          },
          {
            type: "mactip",
            text: "On most Mac keyboards, the **Delete** key works as Backspace (deletes left). Use **fn + Delete** to delete the character to the right, like a PC's Delete key."
          },
          {
            type: "dontworry",
            text: "You don't need to memorise all of these at once! Start with Copy, Cut, Paste, and the arrow key shortcuts. Add more to your muscle memory over time."
          },
          {
            type: "trythis",
            items: [
              "Open Notes and type a long sentence.",
              "Hold **⌥ + ⇧ + →** and watch it select word by word.",
              "Press **⌘ + C**, click somewhere else, and press **⌘ + V** to paste."
            ]
          }
        ]
      },
      {
        id: "finder-shortcuts",
        title: "Finder & File Shortcuts 📁",
        readingTime: "5 min read",
        content: [
          {
            type: "p",
            text: "Finder is your file manager on Mac. These shortcuts let you navigate files, open folders, rename items, and manage your storage without lifting your hands off the keyboard."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + N", desc: "Open a new Finder window" },
              { keys: "⌘ + ⇧ + N", desc: "Create a New Folder in the current location" },
              { keys: "⌘ + T", desc: "Open a new Finder tab" },
              { keys: "⌘ + O", desc: "Open the selected file or folder" },
              { keys: "Return / Enter", desc: "Rename the selected file or folder" },
              { keys: "⌘ + Delete", desc: "Move selected items to the Trash" },
              { keys: "⌘ + ⇧ + Delete", desc: "Empty the Trash" },
              { keys: "⌘ + D", desc: "Duplicate the selected file" },
              { keys: "⌘ + I", desc: "Show Get Info panel for the selected item" },
              { keys: "⌘ + ⇧ + .", desc: "Toggle showing hidden files (dot files)" },
              { keys: "⌘ + 1", desc: "View as Icons" },
              { keys: "⌘ + 2", desc: "View as List" },
              { keys: "⌘ + 3", desc: "View as Columns" },
              { keys: "⌘ + 4", desc: "View as Gallery" },
              { keys: "⌘ + ⇧ + H", desc: "Go to Home folder" },
              { keys: "⌘ + ⇧ + D", desc: "Go to Desktop" },
              { keys: "⌘ + ⇧ + A", desc: "Go to Applications folder" },
              { keys: "⌘ + ⇧ + G", desc: "Go to a specific folder path (type path in dialog)" },
              { keys: "Space", desc: "Quick Look — preview a file without opening it" },
              { keys: "⌘ + ⌥ + L", desc: "Go to Downloads folder" }
            ]
          },
          {
            type: "mactip",
            text: "**Quick Look (Space)** is one of the most powerful Mac-only features. Select any file in Finder and press Space to preview it instantly — images, PDFs, videos — without opening the full app!"
          },
          {
            type: "trythis",
            items: [
              "Open Finder and press **⌘ + ⇧ + N** to create a new folder.",
              "Click any file and press **Space** to Quick Look preview it.",
              "Press **⌘ + ⇧ + .** to reveal hidden dot files in any folder."
            ]
          }
        ]
      },
      {
        id: "screenshot-shortcuts",
        title: "Screenshot & Screen Shortcuts 📸",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "Mac has a powerful built-in screenshot system. You can capture your entire screen, a specific window, or a custom selected area — and even record your screen — all without any third-party app."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + ⇧ + 3", desc: "Screenshot the entire screen (saved to Desktop)" },
              { keys: "⌘ + ⇧ + 4", desc: "Screenshot a selected area (drag to select)" },
              { keys: "⌘ + ⇧ + 4, then Space", desc: "Screenshot a specific window (click on it)" },
              { keys: "⌘ + ⇧ + 5", desc: "Open Screenshot toolbar (all options + screen recording)" },
              { keys: "⌘ + ⇧ + 6", desc: "Screenshot the Touch Bar (on MacBooks that have it)" },
              { keys: "⌃ + ⌘ + ⇧ + 3", desc: "Screenshot entire screen and copy to clipboard (no file saved)" },
              { keys: "⌃ + ⌘ + ⇧ + 4", desc: "Screenshot selected area and copy to clipboard" },
              { keys: "⌃ + ⌘ + ⇧ + 4, Space", desc: "Screenshot a window and copy to clipboard" }
            ]
          },
          {
            type: "remember",
            text: "Adding **⌃ (Control)** to any screenshot shortcut copies it to clipboard instead of saving a file. Useful when you just want to paste a screenshot into a message or document!"
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + ⇧ + 5 → Record", desc: "Record full screen video" },
              { keys: "⌃ + ⌘ + Q", desc: "Lock your screen immediately" },
              { keys: "⌘ + ⌃ + Q", desc: "Lock screen (alternative shortcut)" },
              { keys: "fn + ⌃ + Q", desc: "Put display to sleep" },
              { keys: "⌘ + ⌥ + Eject", desc: "Put Mac to sleep" }
            ]
          },
          {
            type: "mactip",
            text: "Use **⌘ + ⇧ + 5** to open the screenshot toolbar. From there you can set a 5 or 10-second timer before taking the screenshot — perfect for capturing dropdown menus that disappear when you press keys!"
          }
        ]
      },
      {
        id: "browser-shortcuts",
        title: "Safari & Browser Shortcuts 🌐",
        readingTime: "5 min read",
        content: [
          {
            type: "p",
            text: "Whether you use Safari, Chrome, or Firefox, most browser shortcuts are the same. These shortcuts help you navigate tabs, manage history, and browse the web without touching the mouse."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + T", desc: "Open a new browser tab" },
              { keys: "⌘ + W", desc: "Close the current tab" },
              { keys: "⌘ + ⇧ + T", desc: "Reopen the last closed tab" },
              { keys: "⌘ + R", desc: "Refresh / Reload the current page" },
              { keys: "⌘ + ⇧ + R", desc: "Hard Reload — reload without cache (Chrome/Firefox)" },
              { keys: "⌘ + L", desc: "Focus the address bar / URL bar" },
              { keys: "⌘ + ←", desc: "Go Back to previous page" },
              { keys: "⌘ + →", desc: "Go Forward to next page" },
              { keys: "⌘ + 1–9", desc: "Jump to a specific tab (⌘+1 = first, ⌘+2 = second, etc.)" },
              { keys: "⌃ + Tab", desc: "Switch to the next tab" },
              { keys: "⌃ + ⇧ + Tab", desc: "Switch to the previous tab" },
              { keys: "⌘ + D", desc: "Bookmark the current page" },
              { keys: "⌘ + ⇧ + B", desc: "Show/Hide the Bookmarks Bar" },
              { keys: "⌘ + Y", desc: "Open Browsing History" },
              { keys: "⌘ + ⇧ + Delete", desc: "Clear browsing history and cache" },
              { keys: "⌘ + ⌥ + I", desc: "Open Developer Tools / Inspector" },
              { keys: "⌘ + +", desc: "Zoom in on the page" },
              { keys: "⌘ + -", desc: "Zoom out on the page" },
              { keys: "⌘ + 0", desc: "Reset zoom to 100%" },
              { keys: "Space", desc: "Scroll down the page" },
              { keys: "⇧ + Space", desc: "Scroll up the page" }
            ]
          },
          {
            type: "mactip",
            text: "Press **⌘ + L** to jump to the address bar, then immediately start typing a URL or search query. This is much faster than reaching for the mouse to click the bar."
          },
          {
            type: "trythis",
            items: [
              "Open Safari and press **⌘ + T** three times to open 3 new tabs.",
              "Press **⌘ + 1**, **⌘ + 2**, **⌘ + 3** to jump between them.",
              "Close all three with **⌘ + W** and press **⌘ + ⇧ + T** three times to reopen them."
            ]
          }
        ]
      },
      {
        id: "advanced-system-shortcuts",
        title: "Advanced System & Accessibility Shortcuts 🔧",
        readingTime: "6 min read",
        content: [
          {
            type: "p",
            text: "These advanced shortcuts give you deeper control over macOS — Mission Control, Spaces, Spotlight, Siri, accessibility features, and power management. These are the shortcuts that power users rely on every day."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌃ + ↑", desc: "Mission Control — see all open windows and Spaces" },
              { keys: "⌃ + ↓", desc: "App Exposé — see all windows of the current app" },
              { keys: "⌃ + → / ←", desc: "Switch between Spaces (virtual desktops)" },
              { keys: "F11 or fn+F11", desc: "Show Desktop — hide all windows temporarily" },
              { keys: "⌘ + Space", desc: "Open Spotlight Search" },
              { keys: "⌥ + ⌘ + Space", desc: "Open Finder Search window" },
              { keys: "⌘ + ⌃ + Space", desc: "Open Character Viewer (emoji & symbols keyboard)" }
            ]
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + ⌥ + D", desc: "Show/Hide the Dock" },
              { keys: "⌃ + ⌘ + F", desc: "Enter/Exit Full Screen mode for the current app" },
              { keys: "⌘ + ⌥ + Esc", desc: "Force Quit — open the Force Quit dialog for frozen apps" },
              { keys: "⌘ + ⌥ + ⇧ + Esc (hold 3s)", desc: "Force Quit the front-most app immediately" },
              { keys: "⌃ + ⌘ + Eject", desc: "Restart your Mac" },
              { keys: "⌃ + ⌥ + ⌘ + Eject", desc: "Shut down your Mac" },
              { keys: "⌃ + Power", desc: "Show dialog: Restart / Sleep / Shut Down" }
            ]
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + ⌥ + F5", desc: "Open Accessibility Options" },
              { keys: "⌥ + ⌘ + 8", desc: "Toggle Zoom (screen magnifier) on/off" },
              { keys: "⌥ + ⌘ + +", desc: "Zoom in (when Zoom is enabled)" },
              { keys: "⌥ + ⌘ + -", desc: "Zoom out (when Zoom is enabled)" },
              { keys: "⌃ + ⌥ + ⌘ + 8", desc: "Invert Display Colors" },
              { keys: "⌘ + ⌥ + T", desc: "Show/Hide Toolbar in current app" },
              { keys: "⌘ + ⌥ + S", desc: "Show/Hide Sidebar in current app" }
            ]
          },
          {
            type: "remember",
            text: "**⌘ + ⌥ + Esc** is the Mac equivalent of Ctrl+Alt+Delete on Windows. Use it whenever an app freezes — it opens the Force Quit menu where you can kill the unresponsive app."
          },
          {
            type: "mactip",
            text: "Set up **Spaces** (virtual desktops) in Mission Control. Then use **⌃ + →/←** to glide between them. Keep your browser on Space 1, code editor on Space 2, and communication apps on Space 3 for a super-organised workflow!"
          },
          {
            type: "trythis",
            items: [
              "Press **⌃ + ↑** to enter Mission Control. Look at your Spaces at the top.",
              "Press **⌘ + ⌃ + Space** to open the emoji keyboard and insert an emoji anywhere.",
              "Try **⌘ + ⌥ + Esc** to see the Force Quit window (you can close it safely)."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "vscode-shortcuts",
    name: "VS Code Shortcuts",
    emoji: "💻",
    shortDesc: "Supercharge your coding with every essential VS Code keyboard shortcut.",
    lessonCount: 5,
    difficulty: "Beginner",
    lessons: [
      {
        id: "editor-basics-shortcuts",
        title: "Editor Basics & Navigation 🗺️",
        readingTime: "6 min read",
        content: [
          {
            type: "p",
            text: "Visual Studio Code (VS Code) is the world's most popular code editor. It's packed with keyboard shortcuts that let you write and navigate code at lightning speed 🚀. Here are the fundamentals every developer should know."
          },
          {
            type: "ul",
            items: [
              "**⌘ (Command)** — primary modifier in VS Code on Mac",
              "**⌥ (Option)** — used for word-level and alternate actions",
              "**⌃ (Control)** — used for some specific VS Code actions",
              "**⇧ (Shift)** — extends selection or reverses direction",
              "**fn (Function)** — activates F-key shortcuts (F1–F12)"
            ]
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + P", desc: "Quick Open — search and open any file by name instantly" },
              { keys: "⌘ + ⇧ + P", desc: "Command Palette — run any VS Code command by name" },
              { keys: "⌘ + ,", desc: "Open Settings" },
              { keys: "⌘ + K, ⌘ + S", desc: "Open Keyboard Shortcuts editor" },
              { keys: "⌘ + \\", desc: "Split editor — open a second editor panel side by side" },
              { keys: "⌘ + 1 / 2 / 3", desc: "Focus on editor group 1, 2, or 3" },
              { keys: "⌃ + Tab", desc: "Switch between open files (editor tabs)" },
              { keys: "⌃ + ⇧ + Tab", desc: "Switch between open files in reverse order" },
              { keys: "⌘ + ⇧ + E", desc: "Open Explorer panel (file tree)" },
              { keys: "⌘ + ⇧ + F", desc: "Open Search panel (search across all files)" },
              { keys: "⌘ + ⇧ + G", desc: "Open Source Control (Git) panel" },
              { keys: "⌘ + ⇧ + X", desc: "Open Extensions panel" },
              { keys: "⌘ + B", desc: "Toggle Sidebar visibility" },
              { keys: "⌘ + J", desc: "Toggle integrated Terminal panel" },
              { keys: "⌘ + ⇧ + `", desc: "Open a new integrated Terminal" },
              { keys: "⌘ + K, Z", desc: "Toggle Zen Mode — distraction-free full-screen editing" }
            ]
          },
          {
            type: "remember",
            text: "**⌘ + P** and **⌘ + ⇧ + P** are the two most powerful shortcuts in VS Code. The first lets you open any file instantly, the second lets you run any command. Master these two and everything else becomes easier to discover!"
          },
          {
            type: "mactip",
            text: "In VS Code, **⌘ + ⇧ + P** opens the Command Palette. Type anything here — 'format document', 'git commit', 'change theme' — it searches all available commands. This is your swiss army knife!"
          },
          {
            type: "trythis",
            items: [
              "Open VS Code and press **⌘ + P** to open Quick Open. Start typing a filename.",
              "Press **⌘ + ⇧ + P** and type 'color theme' to change your editor theme.",
              "Press **⌘ + B** to toggle the Sidebar. Press it again to bring it back."
            ]
          }
        ]
      },
      {
        id: "code-editing-shortcuts",
        title: "Code Editing Shortcuts ✏️",
        readingTime: "7 min read",
        content: [
          {
            type: "p",
            text: "These shortcuts help you write, move, and transform code without touching the mouse. VS Code's editing shortcuts are incredibly powerful — from moving entire lines of code to commenting out blocks instantly."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + X", desc: "Cut the current line (no selection needed!)" },
              { keys: "⌘ + C", desc: "Copy the current line (no selection needed!)" },
              { keys: "⌘ + Enter", desc: "Insert a new line below (cursor doesn't need to be at end)" },
              { keys: "⌘ + ⇧ + Enter", desc: "Insert a new line above the current line" },
              { keys: "⌥ + ↑", desc: "Move the current line UP" },
              { keys: "⌥ + ↓", desc: "Move the current line DOWN" },
              { keys: "⌥ + ⇧ + ↑", desc: "Copy/Duplicate the current line above" },
              { keys: "⌥ + ⇧ + ↓", desc: "Copy/Duplicate the current line below" },
              { keys: "⌘ + ⇧ + K", desc: "Delete the entire current line" },
              { keys: "⌘ + /", desc: "Toggle line comment (adds/removes // comment)" },
              { keys: "⌥ + ⇧ + A", desc: "Toggle block comment (adds/removes /* */ comment)" },
              { keys: "⌘ + ]", desc: "Indent the current line (add one tab of indentation)" },
              { keys: "⌘ + [", desc: "Outdent the current line (remove one tab of indentation)" },
              { keys: "⌘ + K, ⌘ + F", desc: "Format the selected code" },
              { keys: "⌥ + ⇧ + F", desc: "Format the entire document" },
              { keys: "⌘ + K, ⌘ + X", desc: "Trim trailing whitespace from all lines" }
            ]
          },
          {
            type: "mactip",
            text: "**⌥ + ↑/↓** to move lines is one of the most satisfying shortcuts to use! You can grab a block of code and drag it up or down through your file without cutting and pasting."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + ⇧ + L", desc: "Select all occurrences of the current selection" },
              { keys: "⌘ + D", desc: "Select next occurrence of the current word/selection" },
              { keys: "⌘ + K, ⌘ + D", desc: "Skip current occurrence and select next one" },
              { keys: "⌘ + U", desc: "Undo last cursor operation" },
              { keys: "⌥ + Click", desc: "Add another cursor at click position (multi-cursor editing)" },
              { keys: "⌥ + ⌘ + ↑", desc: "Add cursor above (vertical multi-cursor)" },
              { keys: "⌥ + ⌘ + ↓", desc: "Add cursor below (vertical multi-cursor)" },
              { keys: "⌥ + ⇧ + I", desc: "Add a cursor at the end of every selected line" }
            ]
          },
          {
            type: "remember",
            text: "Multi-cursor editing is one of VS Code's superpowers. Use **⌘ + D** to keep selecting the next occurrence of a word and edit them all simultaneously. This is incredible for renaming variables or editing repeated patterns!"
          },
          {
            type: "trythis",
            items: [
              "In any code file, click on a variable name and press **⌘ + D** multiple times — watch it select more instances.",
              "Type some code, then press **⌥ + ↓** to move the entire line down.",
              "Select multiple lines and press **⌘ + /** to comment them all out at once."
            ]
          }
        ]
      },
      {
        id: "navigation-search-shortcuts",
        title: "Navigation & Search Shortcuts 🔍",
        readingTime: "5 min read",
        content: [
          {
            type: "p",
            text: "Navigating large codebases is one of the biggest challenges in development. VS Code's navigation and search shortcuts let you jump anywhere instantly — to a line, a symbol, a definition, or even across your entire project."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + G", desc: "Go to Line — type a line number to jump there instantly" },
              { keys: "⌘ + ⇧ + O", desc: "Go to Symbol — jump to any function, class, or variable in the file" },
              { keys: "⌘ + T", desc: "Go to Symbol in Workspace — search symbols across ALL files" },
              { keys: "F12", desc: "Go to Definition — jump to where a function/variable is defined" },
              { keys: "⌥ + F12", desc: "Peek Definition — preview the definition without leaving current file" },
              { keys: "⌘ + F12", desc: "Go to Implementation" },
              { keys: "⇧ + F12", desc: "Find All References — show everywhere this symbol is used" },
              { keys: "⌃ + -", desc: "Go Back — navigate to previous cursor location" },
              { keys: "⌃ + ⇧ + -", desc: "Go Forward — navigate to next cursor location" },
              { keys: "⌘ + ⇧ + \\", desc: "Jump to matching bracket" }
            ]
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + F", desc: "Find within the current file" },
              { keys: "⌘ + H", desc: "Find and Replace within the current file" },
              { keys: "⌘ + ⇧ + F", desc: "Search across all files in the workspace" },
              { keys: "⌘ + ⇧ + H", desc: "Replace across all files in the workspace" },
              { keys: "⌥ + Return (in search)", desc: "Select all search results (then edit them all at once)" },
              { keys: "F3", desc: "Find Next occurrence" },
              { keys: "⇧ + F3", desc: "Find Previous occurrence" }
            ]
          },
          {
            type: "mactip",
            text: "**⌘ + ⇧ + F** opens workspace-wide search. You can search with regex, match case, or whole words. This is incredibly powerful for finding all usages of a function across your entire project."
          },
          {
            type: "trythis",
            items: [
              "Press **⌘ + G** in any file, type a line number, and press Enter to jump there.",
              "Click on a function name and press **F12** to go to its definition.",
              "Press **⇧ + F12** on any function to see all the places it's called."
            ]
          }
        ]
      },
      {
        id: "git-terminal-shortcuts",
        title: "Git & Terminal Shortcuts 🔀",
        readingTime: "5 min read",
        content: [
          {
            type: "p",
            text: "VS Code has Git built in and an integrated terminal. These shortcuts let you manage version control and run commands without ever leaving the editor — keeping you in the flow state."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌃ + `", desc: "Toggle the integrated Terminal open/closed" },
              { keys: "⌘ + ⇧ + `", desc: "Create a new Terminal instance" },
              { keys: "⌘ + ⇧ + 5", desc: "Split the Terminal panel into two" },
              { keys: "⌃ + ⇧ + `", desc: "Create a new Terminal (alternate)" },
              { keys: "⌘ + ⇧ + G", desc: "Open Source Control (Git) panel" }
            ]
          },
          {
            type: "p",
            text: "When working in the **integrated terminal**, these shortcuts are especially useful:"
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌃ + C", desc: "Cancel/stop the running terminal command" },
              { keys: "⌃ + L", desc: "Clear the terminal screen" },
              { keys: "↑ / ↓", desc: "Navigate through command history" },
              { keys: "⌃ + R", desc: "Reverse search through command history" },
              { keys: "⌃ + A", desc: "Move cursor to the beginning of the terminal line" },
              { keys: "⌃ + E", desc: "Move cursor to the end of the terminal line" },
              { keys: "⌃ + U", desc: "Delete everything before the cursor in terminal" },
              { keys: "⌃ + K", desc: "Delete everything after the cursor in terminal" },
              { keys: "⌃ + W", desc: "Delete the word before the cursor in terminal" },
              { keys: "Tab", desc: "Auto-complete file/folder/command names in terminal" }
            ]
          },
          {
            type: "remember",
            text: "**⌃ + R** in the terminal opens a reverse search through your command history. Start typing part of a command you ran before, and it will find it. This is incredibly useful for long commands you don't want to retype!"
          },
          {
            type: "mactip",
            text: "In VS Code's Source Control panel (**⌘ + ⇧ + G**), you can stage files, write commit messages, and commit — all without using Git commands! But knowing the shortcuts above will still make you faster."
          },
          {
            type: "trythis",
            items: [
              "Press **⌃ + `** to open the terminal. Run `ls` to list files.",
              "Press **↑** to navigate back to recent commands you ran.",
              "Press **⌃ + R** and type part of a command to search your history."
            ]
          }
        ]
      },
      {
        id: "debugging-refactoring-shortcuts",
        title: "Debugging & Refactoring Shortcuts 🐛",
        readingTime: "6 min read",
        content: [
          {
            type: "p",
            text: "Debugging and refactoring are a huge part of development. VS Code's built-in debugger and IntelliSense shortcuts make finding bugs and improving code quality fast and intuitive."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "F5", desc: "Start Debugging (or Continue if paused at a breakpoint)" },
              { keys: "⇧ + F5", desc: "Stop Debugging" },
              { keys: "⌘ + ⇧ + F5", desc: "Restart Debugging" },
              { keys: "F9", desc: "Toggle Breakpoint on the current line" },
              { keys: "F10", desc: "Step Over — run next line, don't step into functions" },
              { keys: "F11", desc: "Step Into — step into a function call on this line" },
              { keys: "⇧ + F11", desc: "Step Out — run until the current function returns" },
              { keys: "⌘ + K, ⌘ + I", desc: "Show Hover — show type info/docs for symbol under cursor" }
            ]
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "F2", desc: "Rename Symbol — rename a variable/function everywhere it's used" },
              { keys: "⌘ + .", desc: "Quick Fix — show suggested code fixes and refactors" },
              { keys: "⌘ + ⇧ + R", desc: "Open Refactor menu" },
              { keys: "⌘ + ⇧ + I", desc: "Organise imports (remove unused, sort)" },
              { keys: "⌘ + K, F", desc: "Close the current folder/workspace" },
              { keys: "⌘ + ⇧ + M", desc: "Open Problems panel (see all errors and warnings)" },
              { keys: "F8", desc: "Go to Next Error or Warning in the file" },
              { keys: "⇧ + F8", desc: "Go to Previous Error or Warning in the file" }
            ]
          },
          {
            type: "remember",
            text: "**F2** is one of the most valuable shortcuts for clean code. Click on any variable or function name and press F2 to rename it — VS Code will update every single reference across all your files automatically. No more find-and-replace mistakes!"
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "⌘ + K, ⌘ + C", desc: "Add line comment to selected lines" },
              { keys: "⌘ + K, ⌘ + U", desc: "Remove line comment from selected lines" },
              { keys: "⌘ + ⇧ + V", desc: "Open Markdown Preview for .md files" },
              { keys: "⌘ + K, V", desc: "Open Markdown Preview to the side" },
              { keys: "⌘ + =", desc: "Increase font size in editor" },
              { keys: "⌘ + -", desc: "Decrease font size in editor" },
              { keys: "⌘ + ⇧ + P → 'fold'", desc: "Fold/collapse code sections (search in Command Palette)" }
            ]
          },
          {
            type: "mactip",
            text: "Use **⌘ + .** (Quick Fix) whenever you see a yellow or red squiggle under your code. VS Code will suggest automatic fixes — from importing missing modules to fixing syntax errors. This alone saves hours of debugging time!"
          },
          {
            type: "trythis",
            items: [
              "Click on any variable in your code and press **F2** to rename it across all files.",
              "Press **⌘ + ⇧ + M** to open the Problems panel and see all current errors.",
              "Press **F8** to jump to the next error in your file automatically."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "html-basics",
    name: "HTML Basics",
    emoji: "🌐",
    shortDesc: "Build your first webpage in 1 hour using standard HTML5 tags.",
    lessonCount: 4,
    difficulty: "Beginner",
    lessons: [
      {
        id: "what-is-html",
        title: "What Even IS HTML? 🤔",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "HTML is the skeleton of every website you've ever visited. Imagine building a house 🏠 — before you paint the walls or buy furniture, you need the basic structure: walls, floors, and a roof. HTML is exactly that — the structure of a webpage."
          },
          {
            type: "p",
            text: "HTML stands for **HyperText Markup Language**. It sounds like a big name, but it's a very simple idea:"
          },
          {
            type: "ul",
            items: [
              "**HyperText** → text that links to other pages (like clicking a YouTube link)",
              "**Markup** → putting labels on things so the browser understands them",
              "**Language** → a set of rules to follow, like grammar in English"
            ]
          },
          {
            type: "p",
            text: "HTML tells the browser: \"This is a big heading. That is a small paragraph. And this is an image of a cat.\""
          },
          {
            type: "remember",
            text: "HTML is NOT a programming language. It can't do math or logic. It only gives structure to your content. Think of it as the skeleton 🦴 — CSS adds the skin, JavaScript adds the brain."
          },
          {
            type: "dontworry",
            text: "If \"Markup\" sounds confusing, don't worry! Just think of it as putting sticky notes on different parts of your page!"
          },
          {
            type: "trythis",
            items: [
              "Open TextEdit on your Mac (press **Cmd+Space**, type \"TextEdit\" and press Enter).",
              "Go to the Format menu → click **Make Plain Text** (or press **Cmd+Shift+T**).",
              "Type: `<h1>Hello! I made a webpage!</h1>`",
              "Save the file as `index.html` on your Desktop.",
              "Open Finder → Desktop → double-click `index.html`.",
              "It opens in Safari! Your first webpage! 🎉"
            ]
          },
          {
            type: "mactip",
            text: "Press **Cmd+Space** → type \"TextEdit\" → press Enter to open it quickly."
          }
        ]
      },
      {
        id: "what-is-html5",
        title: "HTML5 — The New and Improved Version ⬆️",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "HTML5 is the latest version of HTML — like iOS 18 compared to iOS 10. It's smarter, faster, and has cool new features built-in."
          },
          {
            type: "p",
            text: "Some of the awesome new tags and capabilities HTML5 added:"
          },
          {
            type: "ul",
            items: [
              "**<video>** tag → embed YouTube-style videos directly in your page without needing plugins",
              "**<audio>** tag → play music directly in the browser with audio controls",
              "**<canvas>** → draw shapes, designs, and animations directly using JavaScript code",
              "**<header>, <footer>, <section>, <article>** → semantic tags that organize web pages properly for search engines",
              "Works great on mobile phones 📱 out of the box!"
            ]
          },
          {
            type: "p",
            text: "Good news: HTML5 is what everyone uses today. You don't need to learn older HTML versions at all!"
          },
          {
            type: "remember",
            text: "When someone says \"learn HTML\", they always mean HTML5."
          }
        ]
      },
      {
        id: "setting-up-vs-code",
        title: "Your Coding Toolbox on Mac 🛠️",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "To write code efficiently, you need a good editor. Visual Studio Code (VS Code) is the best editor in the world, and it runs beautifully on macOS."
          },
          {
            type: "p",
            text: "Follow these steps to set up your Mac for web development:"
          },
          {
            type: "ol",
            items: [
              "**Download VS Code**: Go to [https://code.visualstudio.com/](https://code.visualstudio.com/) and click \"Download Mac Universal\".",
              "**Install**: Locate the downloaded ZIP file in Finder (usually inside Downloads), extract it, and move the \"Visual Studio Code\" application to your **Applications** folder.",
              "**Open VS Code**: Press **Cmd+Space** → type \"Visual Studio Code\" → press Enter.",
              "**Install Extensions**: Open the extensions panel by pressing **Cmd+Shift+X**. Search for and install: \n- **\"Live Server\"** by Ritwick Dey (refreshes browser as you save) \n- **\"HTML Snippets\"** (helps write tags faster).",
              "**Create your first file**: Press **Cmd+N** for a new file. Press **Cmd+Shift+P** → type \"Save As\" → name it `index.html` on your Desktop.",
              "**Start Live Server**: Right-click anywhere inside your `index.html` file → click **Open with Live Server**. Your browser opens automatically and updates as you type! ✨"
            ]
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "Cmd + S", desc: "Save current file" },
              { keys: "Cmd + Z", desc: "Undo last change" },
              { keys: "Cmd + /", desc: "Comment or uncomment a line" },
              { keys: "Cmd + D", desc: "Select next matching word" },
              { keys: "Option + Up/Down", desc: "Move line up or down" }
            ]
          },
          {
            type: "mactip",
            text: "You can move lines of code up and down instantly by holding the **Option** key and pressing the **Up** or **Down** arrow keys."
          }
        ]
      },
      {
        id: "common-html-tags",
        title: "The HTML Tags You'll Actually Use 🏷️",
        readingTime: "5 min read",
        content: [
          {
            type: "p",
            text: "You don't need to memorize hundreds of tags. Here are the 15 tags you will use 90% of the time:"
          },
          {
            type: "p",
            text: "**HEADINGS** (like titles, from biggest to smallest):"
          },
          {
            type: "code",
            language: "html",
            code: `<h1>Biggest Heading</h1>\n<h2>Second Biggest</h2>\n<h3>Third Heading</h3>`
          },
          {
            type: "p",
            text: "**PARAGRAPH** (normal body text):"
          },
          {
            type: "code",
            language: "html",
            code: `<p>This is a normal paragraph of text.</p>`
          },
          {
            type: "p",
            text: "**LINK** (clicks to another page):"
          },
          {
            type: "code",
            language: "html",
            code: `<a href="https://google.com">Click here to go to Google</a>`
          },
          {
            type: "p",
            text: "**IMAGE** (displays a picture):"
          },
          {
            type: "code",
            language: "html",
            code: `<img src="photo.jpg" alt="A description of the photo">`
          },
          {
            type: "p",
            text: "**LISTS** (bullet points vs numbered lists):"
          },
          {
            type: "code",
            language: "html",
            code: `<!-- Unordered (bullet points) -->\n<ul>\n  <li>Apples</li>\n  <li>Bananas</li>\n</ul>\n\n<!-- Ordered (numbered list) -->\n<ol>\n  <li>Wake up</li>\n  <li>Brush teeth</li>\n</ol>`
          },
          {
            type: "p",
            text: "**CONTAINER** (used to group things together):"
          },
          {
            type: "code",
            language: "html",
            code: `<div>This groups stuff together (block layout)</div>\n<span>This is inline grouping</span>`
          },
          {
            type: "p",
            text: "**BOLD & ITALIC** (formatting):"
          },
          {
            type: "code",
            language: "html",
            code: `<strong>Bold text</strong>\n<em>Italic text</em>`
          },
          {
            type: "p",
            text: "**LINE BREAK** (forces a new line):"
          },
          {
            type: "code",
            language: "html",
            code: `<br> <!-- adds a new line (no closing tag needed) -->`
          },
          {
            type: "remember",
            text: "Most HTML tags have an opening <tag> and a closing </tag>. The closing tag has a forward slash. Self-closing tags like <img> and <br> don't need a closing tag."
          },
          {
            type: "trythis",
            items: [
              "Create a new webpage about yourself inside VS Code.",
              "Use an `<h1>` tag for your name.",
              "Use a `<p>` tag for a short introduction.",
              "Use a `<ul>` list with `<li>` tags to showcase your 3 main hobbies!",
              "Save the file (Cmd+S) and check it on Safari using Live Server."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "git-github",
    name: "Git & GitHub",
    emoji: "🔀",
    shortDesc: "Never lose your code again. Learn Git version control and GitHub.",
    lessonCount: 4,
    difficulty: "Beginner",
    lessons: [
      {
        id: "what-is-git",
        title: "Git — Your Code's Time Machine ⏰",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "Here is a situation every beginner coder faces: You build a working application, then change something to add a new feature, now NOTHING works, and you can't remember what you changed! 😭"
          },
          {
            type: "p",
            text: "Git fixes this forever. Git tracks every single change you make to your code — like a save button that remembers EVERY save you have ever made."
          },
          {
            type: "p",
            text: "With Git, you can:"
          },
          {
            type: "ul",
            items: [
              "**Go back to any previous version** (like Cmd+Z but infinite and permanent)",
              "**See exactly what lines changed**, when they changed, and why you changed them",
              "**Work with teammates** without destroying or overwriting each other's code",
              "**Keep multiple versions** of your project (called branches) safely"
            ]
          },
          {
            type: "remember",
            text: "Git runs locally on YOUR Mac. It works completely offline. It is not a website — it is a terminal tool you install."
          },
          {
            type: "dontworry",
            text: "If it sounds complicated, don't worry! Once you use Git for a week, you'll never code without it. It becomes second nature!"
          }
        ]
      },
      {
        id: "installing-git",
        title: "Installing Git on Your Mac 🍎",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "Good news: Your Mac might already have Git preinstalled! Let's check."
          },
          {
            type: "p",
            text: "**Step 1 — Check if Git is installed:**"
          },
          {
            type: "p",
            text: "Open Terminal on your Mac (press **Cmd+Space** → type \"Terminal\" → press Enter)."
          },
          {
            type: "p",
            text: "Type this command and press Enter:"
          },
          {
            type: "code",
            language: "bash",
            code: "git --version"
          },
          {
            type: "p",
            text: "If you see `git version 2.x.x` → Git is already installed! You can skip to Lesson 3. If you see \"command not found\" or a prompt to install command line tools, follow the steps below."
          },
          {
            type: "p",
            text: "**Step 2 — Install Homebrew (Mac's Package Manager):**"
          },
          {
            type: "p",
            text: "Copy and paste this entire command in Terminal and press Enter:"
          },
          {
            type: "code",
            language: "bash",
            code: `/bin/bash -c "$(curl -fsSL https://raw.githubusercontent.com/Homebrew/install/HEAD/install.sh)"`
          },
          {
            type: "p",
            text: "Type your Mac password when prompted (Note: macOS won't show characters typing for security — just type it blindly and press Enter!)."
          },
          {
            type: "p",
            text: "**Step 3 — Add Homebrew to your PATH:**"
          },
          {
            type: "p",
            text: "After the installation finishes, run these commands one by one in Terminal:"
          },
          {
            type: "code",
            language: "bash",
            code: "echo >> ~/.zprofile\necho 'eval \"$(/opt/homebrew/bin/brew shellenv)\"' >> ~/.zprofile\neval \"$(/opt/homebrew/bin/brew shellenv)\""
          },
          {
            type: "p",
            text: "**Step 4 — Install Git via Homebrew:**"
          },
          {
            type: "p",
            text: "Now run the brew command to install Git:"
          },
          {
            type: "code",
            language: "bash",
            code: "brew install git"
          },
          {
            type: "p",
            text: "**Step 5 — Verify:**"
          },
          {
            type: "code",
            language: "bash",
            code: "git --version"
          },
          {
            type: "p",
            text: "You should see `git version 2.x.x` in green! ✅"
          },
          {
            type: "mactip",
            text: "Every time you open a new Terminal window on Mac, Homebrew is automatically loaded and ready. You do not need to repeat this setup!"
          }
        ]
      },
      {
        id: "git-vs-github",
        title: "Git vs GitHub — They're Totally Different! 😲",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "**GIT** = A tool on your Mac that saves your code history locally in your computer."
          },
          {
            type: "p",
            text: "**GITHUB** = A website where you upload and share that code history online."
          },
          {
            type: "p",
            text: "The best analogy to understand this:"
          },
          {
            type: "ul",
            items: [
              "**Git** is like your personal diary 📓 (kept safely at home, private to you)",
              "**GitHub** is like your public blog 🌐 (published online for the world to see and read)"
            ]
          },
          {
            type: "p",
            text: "Another way to think about it:"
          },
          {
            type: "ul",
            items: [
              "**Git** is the camera 📸",
              "**GitHub** is Instagram 📱"
            ]
          },
          {
            type: "p",
            text: "You take photos with the camera (Git), and then you post them online to share (GitHub). GitHub is not the only online platform — other sites like GitLab and Bitbucket also exist, but GitHub is by far the most popular and free!"
          },
          {
            type: "remember",
            text: "Git ≠ GitHub. One is a command-line utility on your Mac. One is a web-based hosting service."
          }
        ]
      },
      {
        id: "first-git-commands",
        title: "Git Commands Every Beginner Must Know 💪",
        readingTime: "5 min read",
        content: [
          {
            type: "p",
            text: "Open Terminal on your Mac and try running your first Git workflow:"
          },
          {
            type: "p",
            text: "**1. SETUP (Do this once on your Mac):**"
          },
          {
            type: "code",
            language: "bash",
            code: `git config --global user.name "Your Name"\ngit config --global user.email "your@email.com"`
          },
          {
            type: "p",
            text: "**2. START TRACKING A PROJECT:**"
          },
          {
            type: "code",
            language: "bash",
            code: `cd ~/Desktop          # Go to your Desktop\nmkdir my-project      # Create a new folder\ncd my-project         # Go inside the folder\ngit init              # Start tracking this folder with Git`
          },
          {
            type: "p",
            text: "**3. CHECK WHAT IS CHANGED:**"
          },
          {
            type: "code",
            language: "bash",
            code: "git status"
          },
          {
            type: "p",
            text: "**4. SAVE YOUR CHANGES:**"
          },
          {
            type: "code",
            language: "bash",
            code: `git add .                          # Stage all changed files\ngit commit -m "My first save point" # Commit changes with a message`
          },
          {
            type: "p",
            text: "**5. SEE HISTORY:**"
          },
          {
            type: "code",
            language: "bash",
            code: "git log"
          },
          {
            type: "p",
            text: "To exit the git log history, press the letter **Q** on your keyboard."
          },
          {
            type: "shortcuts",
            shortcutsList: [
              { keys: "Cmd + T", desc: "Open a new terminal tab" },
              { keys: "Cmd + K", desc: "Clear terminal screen" },
              { keys: "Up Arrow", desc: "Cycle through previous commands" }
            ]
          }
        ]
      }
    ]
  },
  {
    id: "python",
    name: "Python",
    emoji: "🐍",
    shortDesc: "The easiest, friendliest programming language to learn coding.",
    lessonCount: 6,
    difficulty: "Beginner",
    lessons: [
      {
        id: "what-is-python",
        title: "Python — The Friendliest Programming Language 🐍",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "Python is the most beginner-friendly programming language in the world. It reads almost like plain English!"
          },
          {
            type: "p",
            text: "Look at this complete Python code that prints message on screen:"
          },
          {
            type: "code",
            language: "python",
            code: `print("Hello! I am learning Python!")`
          },
          {
            type: "p",
            text: "That is it. One line. And it works! Compare that to C++ which requires 6 lines of code to do the exact same thing."
          },
          {
            type: "p",
            text: "Where is Python used in the real world?"
          },
          {
            type: "ul",
            items: [
              "**🤖 Artificial Intelligence**: Popular machine learning systems (like ChatGPT) run on Python backend.",
              "**🌐 Web Development**: Sites like Instagram and Spotify are built on Python frameworks.",
              "**📊 Data Science**: Analyzing, sorting, and displaying millions of data points easily.",
              "**🤖 Automation**: Writing short scripts to make your Mac perform repetitive tasks automatically."
            ]
          },
          {
            type: "remember",
            text: "Python is the number one recommended first language for complete beginners. If you're new to coding, start here!"
          }
        ]
      },
      {
        id: "installing-python",
        title: "Setting Up Python on Your Mac 🍎",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "Let's check if your Mac already has Python and configure VS Code for it."
          },
          {
            type: "p",
            text: "**Step 1 — Check if Python is installed:**"
          },
          {
            type: "code",
            language: "bash",
            code: "python3 --version"
          },
          {
            type: "p",
            text: "If it prints `Python 3.x.x`, Python is ready! If not, install via Homebrew."
          },
          {
            type: "p",
            text: "**Step 2 — Install via Homebrew:**"
          },
          {
            type: "code",
            language: "bash",
            code: "brew install python"
          },
          {
            type: "p",
            text: "**Step 3 — Verify Python and pip (package manager):**"
          },
          {
            type: "code",
            language: "bash",
            code: "python3 --version\npip3 --version"
          },
          {
            type: "p",
            text: "**Step 4 — Setup VS Code:**"
          },
          {
            type: "p",
            text: "Open VS Code → press **Cmd+Shift+X** → search for **\"Python\"** → click install on the extension by Microsoft."
          },
          {
            type: "p",
            text: "**Step 5 — Run your first script:**"
          },
          {
            type: "ol",
            items: [
              "Press **Cmd+N** to create a new file.",
              "Press **Cmd+Shift+P** → select **Save As** → name it `hello.py` on your Desktop.",
              "Type: `print(\"Hello from Python! 🐍\")`",
              "Press **Cmd+Shift+P** → type **\"Run Python File in Terminal\"** and press Enter.",
              "You will see the output print in the terminal at the bottom!"
            ]
          },
          {
            type: "mactip",
            text: "Python 2 is outdated and not used. Always type `python3` instead of just `python` when running commands on macOS Terminal."
          }
        ]
      },
      {
        id: "python-variables",
        title: "Variables — Boxes That Store Information 📦",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "A variable is like a labeled box where you store information so you can use it later."
          },
          {
            type: "p",
            text: "In Python, creating a variable is very simple:"
          },
          {
            type: "code",
            language: "python",
            code: `name = "Rajnish"       # Stores text (called a String)\nage = 22               # Stores a whole number (called an Integer)\nheight = 5.10          # Stores decimal number (called a Float)\nis_student = True      # Stores True or False (called a Boolean)`
          },
          {
            type: "p",
            text: "Now you can use these boxes in your program:"
          },
          {
            type: "code",
            language: "python",
            code: `print(name) # Output: Rajnish\nprint("My name is", name, "and I am", age, "years old.")\n# Output: My name is Rajnish and I am 22 years old.`
          },
          {
            type: "p",
            text: "Rules for naming your variables:"
          },
          {
            type: "ul",
            items: [
              "✅ `my_name` → use underscores between words (snake_case)",
              "✅ `age2` → numbers are allowed (but never at the start)",
              "❌ `2age` → variables cannot start with a number",
              "❌ `my-name` → hyphens are forbidden (Python thinks you want to subtract)",
              "❌ `class` → you cannot use Python's reserved words"
            ]
          },
          {
            type: "remember",
            text: "Python is case-sensitive! This means `name`, `Name`, and `NAME` are three completely different variables."
          },
          {
            type: "trythis",
            items: [
              "Create a file named `myinfo.py` on your Mac.",
              "Write 3 variables about yourself: `name`, `age`, and `favorite_food`.",
              "Use the `print()` function to display a custom sentence combining all three variables."
            ]
          }
        ]
      },
      {
        id: "python-ifelse",
        title: "Making Decisions in Python 🤔",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "In real life, we make decisions constantly: \"If it is raining, take an umbrella. Otherwise, go without.\" In Python, we write this using `if` and `else` statements."
          },
          {
            type: "code",
            language: "python",
            code: `is_raining = True\n\nif is_raining:\n    print("Take your umbrella! ☂️")\nelse:\n    print("Enjoy the sunshine! ☀️")`
          },
          {
            type: "remember",
            text: "Python uses INDENTATION (4 spaces or 1 Tab) to know what code is inside the if/else blocks. If you don't indent, your code will crash!"
          },
          {
            type: "p",
            text: "You can check multiple choices using `elif` (short for else-if):"
          },
          {
            type: "code",
            language: "python",
            code: `marks = 85\n\nif marks >= 90:\n    print("Grade: A+ 🌟")\nelif marks >= 75:\n    print("Grade: B 👍")\nelif marks >= 60:\n    print("Grade: C 🙂")\nelse:\n    print("Keep studying! 💪")`
          },
          {
            type: "dontworry",
            text: "If you forget the colon (`:`) at the end of the `if`/`elif`/`else` line, don't worry! Everyone does it. Python will highlight it — just add the colon and run your code again."
          },
          {
            type: "mactip",
            text: "In VS Code, when you press Enter after writing a colon, the editor automatically adds the 4-space indentation for you!"
          }
        ]
      },
      {
        id: "python-loops",
        title: "Loops — Do Things Again and Again 🔄",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "Imagine you want to print \"Hello!\" 100 times. Instead of copy-pasting the print statement 100 times, you can write a loop in just 2 lines!"
          },
          {
            type: "p",
            text: "**FOR LOOP** (use this when you know exactly how many times to repeat):"
          },
          {
            type: "code",
            language: "python",
            code: `for i in range(5):\n    print("Hello!", i)`
          },
          {
            type: "p",
            text: "Output of this code:"
          },
          {
            type: "code",
            language: "text",
            code: `Hello! 0\nHello! 1\nHello! 2\nHello! 3\nHello! 4`
          },
          {
            type: "p",
            text: "`range(5)` starts counting at 0 and goes up to, but does not include, 5. You can also loop through a lists of items:"
          },
          {
            type: "code",
            language: "python",
            code: `fruits = ["apple", "mango", "banana"]\nfor fruit in fruits:\n    print("I love", fruit)`
          },
          {
            type: "p",
            text: "**WHILE LOOP** (use this when you want to loop until a condition changes):"
          },
          {
            type: "code",
            language: "python",
            code: `count = 1\nwhile count <= 5:\n    print("Count:", count)\n    count += 1   # Adds 1 to count`
          },
          {
            type: "dontworry",
            text: "If you write a loop that runs forever (an infinite loop), don't panic! Just click inside the VS Code terminal and press **Ctrl+C** (on Mac terminal, this is Ctrl+C, not Cmd+C) to force stop it."
          },
          {
            type: "trythis",
            items: [
              "Create a Python script called `table.py`.",
              "Write a for loop that calculates and prints the 5 times table (from 5, 10, 15... up to 50)."
            ]
          }
        ]
      },
      {
        id: "python-functions",
        title: "Functions — Reusable Superpowers ⚡",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "A function is a block of code that you write once and can reuse as many times as you want. Think of it like a recipe 🍕 — you write the recipe once and use it every time you make the dish."
          },
          {
            type: "p",
            text: "Creating a greeting function in Python:"
          },
          {
            type: "code",
            language: "python",
            code: `def greet(name):\n    print("Hello,", name + "! Welcome to RajnishDocs! 🚀")\n\n# Call the function\ngreet("Rajnish")  # Output: Hello, Rajnish! Welcome to RajnishDocs!\ngreet("Priya")    # Output: Hello, Priya! Welcome to RajnishDocs!`
          },
          {
            type: "p",
            text: "Functions can also calculate and **return** values:"
          },
          {
            type: "code",
            language: "python",
            code: `def add_numbers(a, b):\n    return a + b\n\nresult = add_numbers(10, 5)\nprint(result) # Output: 15`
          },
          {
            type: "p",
            text: "Let's break down the keywords:"
          },
          {
            type: "ul",
            items: [
              "`def` → tells Python \"I am defining a custom function\"",
              "`greet` / `add_numbers` → the name of the function",
              "`(name)` / `(a, b)` → variables the function takes in (called parameters)",
              "`return` → sends a value back out of the function to the main code"
            ]
          },
          {
            type: "remember",
            text: "Functions are the building blocks of clean code. Professional developers write small, focused, reusable functions for everything!"
          },
          {
            type: "trythis",
            items: [
              "Write a function called `calculate_area` in VS Code.",
              "Give it two inputs: `length` and `width`.",
              "Return the area (length × width) and test it by passing 10 and 5."
            ]
          }
        ]
      }
    ]
  },
  {
    id: "cpp-programming",
    name: "C++ Programming",
    emoji: "💻",
    shortDesc: "Master memory and high performance. The language behind video games.",
    lessonCount: 3,
    difficulty: "Intermediate",
    lessons: [
      {
        id: "what-is-cpp",
        title: "C++ — The Language Behind Video Games 🎮",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "C++ is one of the most powerful and fast programming languages in existence. It was created in 1979 by Bjarne Stroustrup. Even though it is over 45 years old, it is still hugely popular!"
          },
          {
            type: "p",
            text: "Why is it still so popular? Speed. C++ is extremely fast, giving you maximum control over system hardware and memory. Think of C++ as a high-performance formula-one racing car 🏎️."
          },
          {
            type: "p",
            text: "Real-world projects built using C++:"
          },
          {
            type: "ul",
            items: [
              "**🎮 High-end video games**: Fortnite, PUBG, Counter-Strike, and game engines like Unreal Engine.",
              "**💻 Operating Systems**: Large parts of Apple macOS and Microsoft Windows are written in C++.",
              "**🌐 Web Browsers**: The core rendering engine of Google Chrome.",
              "**🚀 Aerospace**: Spacecraft software running at NASA."
            ]
          },
          {
            type: "remember",
            text: "C++ is harder to learn than Python, but it teaches you exactly how computers work under the hood regarding memory allocation and processor cycles."
          }
        ]
      },
      {
        id: "setting-up-cpp",
        title: "Setting Up C++ on Your Mac 🍎",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "Your Mac comes with a C++ compiler built-in. Let's make sure it's enabled and set up VS Code."
          },
          {
            type: "p",
            text: "**Step 1 — Install Command Line Developer Tools:**"
          },
          {
            type: "p",
            text: "Open Terminal (Cmd+Space → type \"Terminal\" → press Enter) and run:"
          },
          {
            type: "code",
            language: "bash",
            code: "xcode-select --install"
          },
          {
            type: "p",
            text: "Click \"Install\" in the macOS dialog box that pops up and wait a few minutes for it to finish."
          },
          {
            type: "p",
            text: "**Step 2 — Verify the compiler:**"
          },
          {
            type: "code",
            language: "bash",
            code: "g++ --version"
          },
          {
            type: "p",
            text: "If you see `Apple clang version 15.x.x` (or similar), your C++ compiler is ready!"
          },
          {
            type: "p",
            text: "**Step 3 — Create your C++ file in VS Code:**"
          },
          {
            type: "p",
            text: "Open VS Code → press **Cmd+N** → save the file as `hello.cpp`. The `.cpp` extension stands for C Plus Plus."
          },
          {
            type: "p",
            text: "**Step 4 — Install C++ extension:**"
          },
          {
            type: "p",
            text: "Press **Cmd+Shift+X** → search for **\"C++\"** → install \"C/C++\" extension by Microsoft."
          },
          {
            type: "p",
            text: "**Step 5 — Compile and Run in terminal:**"
          },
          {
            type: "p",
            text: "Open VS Code integrated terminal (press **Ctrl+\`** or go to Terminal menu → New Terminal):"
          },
          {
            type: "code",
            language: "bash",
            code: "g++ hello.cpp -o hello    # Compiles code into a runner named 'hello'\n./hello                   # Runs the compiled code"
          },
          {
            type: "mactip",
            text: "`g++` is the compiler tool that takes your human C++ code and compiles it into machine instructions that your Mac processor runs directly."
          }
        ]
      },
      {
        id: "first-cpp-program",
        title: "Hello World in C++ 🌍",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "Let's write a standard C++ program. Type this code into `hello.cpp`:"
          },
          {
            type: "code",
            language: "cpp",
            code: `#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello World! I am learning C++!" << endl;\n    return 0;\n}`
          },
          {
            type: "p",
            text: "Let's explain what every single line does:"
          },
          {
            type: "ul",
            items: [
              "`#include <iostream>`: Imports input/output library. Essential for printing text.",
              "`using namespace std;`: Allows us to use standard tags (like `cout`) directly without adding prefix `std::` every time.",
              "`int main() { ... }`: The entry point of every C++ program. Execution starts inside these curly braces.",
              "`cout << \"...\" << endl;`: Prints characters to the terminal. `endl` ends the current line (like pressing return). The semicolon `;` at the end of the line is strictly required!",
              "`return 0;`: Tells the operating system that your program finished successfully."
            ]
          },
          {
            type: "remember",
            text: "Semicolons `;` are mandatory at the end of statements in C++. If you forget even a single semicolon, your program won't compile!"
          }
        ]
      }
    ]
  },
  {
    id: "django",
    name: "Django",
    emoji: "⚙️",
    shortDesc: "Build secure, scalable websites fast using Python web framework.",
    lessonCount: 2,
    difficulty: "Intermediate",
    lessons: [
      {
        id: "what-is-django",
        title: "Django — Build Real Websites with Python! 🌐",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "Websites need a backend to store user database details, handle secure logins, and serve dynamic content. Building all of this from scratch would take months."
          },
          {
            type: "p",
            text: "Django builds it for you in hours! Django is a robust web framework built with Python. A framework is like a pre-furnished apartment 🏠 — the structures are already set up, and you just move in and decorate!"
          },
          {
            type: "p",
            text: "Who uses Django?"
          },
          {
            type: "ul",
            items: [
              "**Instagram** — uses Django for backend database, scalability, and handling millions of uploads.",
              "**Spotify** — uses Django to organize database components and API responses.",
              "**NASA** — official web portals use Django for stability and security."
            ]
          },
          {
            type: "remember",
            text: "Make sure you learn basic Python (variables, loops, functions) before starting Django!"
          }
        ]
      },
      {
        id: "installing-django",
        title: "Getting Django Running on Mac 🍎",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "Let's install Django and run your first web server on macOS."
          },
          {
            type: "p",
            text: "**Step 1 — Verify Python:**"
          },
          {
            type: "code",
            language: "bash",
            code: "python3 --version"
          },
          {
            type: "p",
            text: "**Step 2 — Install Django via pip:**"
          },
          {
            type: "code",
            language: "bash",
            code: "pip3 install django"
          },
          {
            type: "p",
            text: "**Step 3 — Check version:**"
          },
          {
            type: "code",
            language: "bash",
            code: "python3 -m django --version"
          },
          {
            type: "p",
            text: "**Step 4 — Initialize your project and run server:**"
          },
          {
            type: "code",
            language: "bash",
            code: "cd ~/Desktop\ndjango-admin startproject mywebsite\ncd mywebsite\npython3 manage.py runserver"
          },
          {
            type: "p",
            text: "**Step 5 — Open browser:**"
          },
          {
            type: "p",
            text: "Open Safari and go to [http://127.0.0.1:8000/](http://127.0.0.1:8000/). You will see Django's default rocket installation success page! 🚀"
          },
          {
            type: "mactip",
            text: "`127.0.0.1` is your Mac's own local address (called localhost). It means the website is running locally on your computer, not live on the internet."
          },
          {
            type: "dontworry",
            text: "To shut down the Django web server in terminal, press **Ctrl+C** (on Mac, this is Ctrl+C)."
          }
        ]
      }
    ]
  },
  {
    id: "sql-databases",
    name: "SQL & Databases",
    emoji: "🗄️",
    shortDesc: "Talk to databases like a pro. Query, filter, and organize information.",
    lessonCount: 2,
    difficulty: "Beginner",
    lessons: [
      {
        id: "what-is-sql",
        title: "SQL — How Apps Remember Everything 🧠",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "Every app you use needs to remember data. WhatsApp remembers your chats. Instagram remembers your followers. Swiggy remembers your order history. This information is saved in a DATABASE."
          },
          {
            type: "p",
            text: "SQL (Structured Query Language) is the specialized language used to talk to databases. Think of a database like a supercharged Excel spreadsheet 📊:"
          },
          {
            type: "ul",
            items: [
              "Contains millions of rows and columns",
              "Can search and filter items in milliseconds",
              "Enables thousands of people to read/write at the same time without crashing"
            ]
          },
          {
            type: "p",
            text: "There are 4 core SQL database commands:"
          },
          {
            type: "ul",
            items: [
              "**SELECT** → \"Show me data\" (Read)",
              "**INSERT** → \"Add new data\" (Create)",
              "**UPDATE** → \"Change existing data\" (Update)",
              "**DELETE** → \"Remove data\" (Delete)"
            ]
          },
          {
            type: "remember",
            text: "These four operations are called CRUD (Create, Read, Update, Delete). CRUD is the absolute backbone of web programming!"
          }
        ]
      },
      {
        id: "installing-postgres",
        title: "Setting Up PostgreSQL on Mac 🍎",
        readingTime: "4 min read",
        content: [
          {
            type: "p",
            text: "PostgreSQL (Postgres) is the industry-standard SQL database. Let's install it on your Mac."
          },
          {
            type: "p",
            text: "**Step 1 — Install Postgres via Homebrew:**"
          },
          {
            type: "code",
            language: "bash",
            code: "brew install postgresql@15"
          },
          {
            type: "p",
            text: "**Step 2 — Start the background service:**"
          },
          {
            type: "code",
            language: "bash",
            code: "brew services start postgresql@15"
          },
          {
            type: "p",
            text: "**Step 3 — Check if Postgres is running:**"
          },
          {
            type: "code",
            language: "bash",
            code: "psql --version"
          },
          {
            type: "p",
            text: "**Step 4 — Enter database prompt:**"
          },
          {
            type: "code",
            language: "bash",
            code: "psql postgres"
          },
          {
            type: "p",
            text: "You will see: `postgres=#` which means you are connected! To exit the prompt, type `\\q` and press Enter."
          },
          {
            type: "mactip",
            text: "Run `brew services list` in macOS Terminal to see a list of running packages. If postgresql is running, it will show as green 'started'."
          }
        ]
      }
    ]
  },
  {
    id: "devops",
    name: "DevOps",
    emoji: "🚀",
    shortDesc: "Ship your code to live servers and host your web projects online.",
    lessonCount: 1,
    difficulty: "Intermediate",
    lessons: [
      {
        id: "what-is-devops",
        title: "DevOps — How Your Code Reaches the World 🌍",
        readingTime: "3 min read",
        content: [
          {
            type: "p",
            text: "You've built a website on your Mac. It works perfectly! But a friend in another city cannot see it. Why? Because the code is only running on your local Mac, not on the internet."
          },
          {
            type: "p",
            text: "DevOps is the process of putting your code on a public cloud SERVER — a computer that is connected to the internet 24/7 so anyone can visit it."
          },
          {
            type: "p",
            text: "DevOps = **Development** + **Operations**"
          },
          {
            type: "ul",
            items: [
              "**Development** → Writing code on your laptop",
              "**Operations** → Managing the live internet server running your site"
            ]
          },
          {
            type: "p",
            text: "Here is how code travels:"
          },
          {
            type: "ol",
            items: [
              "You write code on your Mac 💻",
              "You push your code history to GitHub 🐙",
              "GitHub sends it to a cloud server ☁️",
              "The server runs the website, making it accessible to the world! 🎉"
            ]
          },
          {
            type: "remember",
            text: "The main tools we use in DevOps are: Nginx (to direct traffic), Docker (to package apps so they run anywhere), and SSL certificates (for the security lock 🔒 icon in the browser)."
          }
        ]
      }
    ]
  }
];
