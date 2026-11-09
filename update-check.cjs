const { execSync } = require('child_process');

try {
  execSync('git fetch origin main');
  const status = execSync('git status -uno').toString();
  console.log(status);
} catch(e) {
  console.log(e.message);
}
