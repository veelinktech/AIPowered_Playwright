const fs = require('fs');
const path = require('path');

function readScrum101Config() {
  const storyPath = path.resolve(__dirname, '..', 'user_stories', 'SCRUM-101.md');
  const story = fs.readFileSync(storyPath, 'utf8');

  const applicationUrl = story.match(/## Application URL\s*\n([^\s]+)/)?.[1];
  const username = process.env.SAUCE_USERNAME || story.match(/Username:\s*`([^`]+)`/)?.[1];
  const password = process.env.SAUCE_PASSWORD || story.match(/Password:\s*`([^`]+)`/)?.[1];

  if (!applicationUrl || !username || !password) {
    throw new Error('SCRUM-101 application URL or test credentials could not be read.');
  }

  return { applicationUrl, username, password };
}

module.exports = { readScrum101Config };
