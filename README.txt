============================================================
  ClientFlow Agency — Local Setup Guide
============================================================

REQUIREMENTS
------------
- Python (used to run a local web server)
- An internet connection (for fonts from Google Fonts)
- A modern browser (Chrome, Firefox, Safari, Edge)


------------------------------------------------------------
  MAC / LINUX
------------------------------------------------------------

1. Make sure Python 3 is installed.
   Open Terminal and type:

     python3 --version

   If you see a version number, you're good.
   If not, install from: https://www.python.org/downloads/

2. Open Terminal and navigate to this folder.
   For example, if this folder is on your Desktop:

     cd ~/Desktop/clientflow

3. Run the start script:

     bash start.sh

   Or make it executable first, then double-click it:

     chmod +x start.sh
     ./start.sh

4. Your browser will open automatically at:

     http://localhost:5000

   To stop the server, press Ctrl + C in the Terminal window.


------------------------------------------------------------
  WINDOWS
------------------------------------------------------------

1. Make sure Python is installed.
   Open Command Prompt and type:

     python --version

   If you see a version number, you're good.
   If not, install from: https://www.python.org/downloads/
   IMPORTANT: During installation, check the box that says
   "Add Python to PATH" before clicking Install.

2. Navigate to this folder in File Explorer.

3. Double-click start.bat

   OR open Command Prompt in this folder and run:

     start.bat

4. Your browser will open automatically at:

     http://localhost:5000

   To stop the server, press Ctrl + C in the Command Prompt
   window, or just close it.


------------------------------------------------------------
  WHY A SERVER? (not just opening the file)
------------------------------------------------------------

The site embeds a dashboard preview inside an <iframe>.
Browsers block local iframes when you open files directly
(file://) for security reasons. Running a local server
(http://localhost) bypasses this restriction and lets
everything display correctly.


------------------------------------------------------------
  FILES IN THIS FOLDER
------------------------------------------------------------

  index.html          Main page
  index.css           Core styles and responsive layout
  animations.css      Keyframe animations
  parallax.css        Parallax depth effects
  effects.css         3D card and spotlight effects
  main.js             Navigation, scroll, and interactions
  parallax.js         Scroll-driven parallax engine
  effects.js          Orbs, film grain, and 3D transitions
  assets/
    dashboard.html    Dashboard mockup (used in iframes)

============================================================
