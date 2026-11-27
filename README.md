# Placement Portal — Frontend + JSON Server

## Project structure
- HTML pages: Home, Login, Register, Student Dashboard, Jobs, Applications, Interviews, Admin Dashboard
- `css/`: page styles
- `js/`: browser-side JavaScript and JSON Server API helper
- `data/db.json`: local JSON Server database
- `resources/`: three original student career-resource PDFs
- `package.json`: JSON Server start script
- `.env` / `.env.example`: configuration reference

## Run on macOS
1. Open this folder in VS Code.
2. Run `npm install` once.
3. Start the data store: `npm run db`.
4. Keep that terminal open.
5. Open `index.html` with VS Code Live Server.

JSON Server runs at `http://127.0.0.1:3002`. Test it at `http://127.0.0.1:3002/students`. The app's browser-side API helper uses the same port. Port 3002 is used to avoid the previously occupied 3001 port.

If port 3002 is already in use, run `lsof -nP -iTCP:3002 -sTCP:LISTEN` and stop only the process you recognise as the old JSON Server, or change both `package.json` and `js/api.js` to the same free port.

## Demo admin login
- Email: `mk9142812668@gmail.com`
- Password: `Madhav@123`

## Student registration and eligibility
Students must register before login. Registration collects name, email, course, CGPA, attendance and password. Attendance eligibility threshold is 75%. Admin can configure demo company CGPA thresholds between 6.5 and 8.0. These are editable example thresholds, not verified current company policies; confirm actual placement notices.

## Interview workflow
- Shipped `data/db.json` has no seeded/demo interviews.
- Student applies to a job; the application timestamp is stored in `applications`.
- Admin can schedule only by selecting an existing submitted application.
- Student and company details are derived from that application; the interview stores `applicationId`, `studentId` and `jobId`.
- Admin must select a future date and time.
- Student dashboard and Interview Schedule show future interviews dynamically; elapsed interviews are placed under Past, never Upcoming.

## Career resources
The Dashboard's Career Resources links open the local PDFs:
- `resources/aptitude-material.pdf`
- `resources/resume-tips-guide.pdf`
- `resources/interview-preparation-guide.pdf`

The guides are original summaries, frameworks and practice material informed by linked university career-centre and placement-preparation resources. Source links are included inside each PDF.

## Important limitations
This project uses JSON Server as a local demo data store; it does not use Express or a custom backend. `.env` is included as a configuration reference, but JSON Server's CLI does not automatically load it. Student passwords are stored in the JSON file as plain text and admin login is checked in browser JavaScript. This is not secure production authentication. Do not enter real passwords or sensitive student information.
