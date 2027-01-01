// Builds the path of a report file. The result is also used in artifact
// names and links, so it must use forward slashes on every OS.
const path = require('node:path');

function reportPath(name) {
  return path.join('reports', `${name}.txt`);
}

module.exports = { reportPath };
