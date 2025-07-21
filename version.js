const { execSync } = require('child_process');
const fs = require('fs');

const pomXml = fs.readFileSync('pom.xml', 'utf-8');
const versionMatch = pomXml.match(/<version>(.*?)<\/version>/);
const version = versionMatch ? versionMatch[1] : 'unknown';

const gitSha = execSync('git -c "safe.directory=$(pwd)" rev-parse --short HEAD')
  .toString()
  .trim();

const fullVersion = `${version} build ${gitSha}`;

fs.writeFileSync('.env.local', `VITE_APP_VERSION="${fullVersion}"\n`);
console.log(`Version written: ${fullVersion}`);