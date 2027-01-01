// Prints the claims of this job's OIDC token WITHOUT printing the token.
// Needs `permissions: id-token: write` on the job.
const url = process.env.ACTIONS_ID_TOKEN_REQUEST_URL;
const requestToken = process.env.ACTIONS_ID_TOKEN_REQUEST_TOKEN;

async function main() {
  if (!url || !requestToken) {
    console.error('No OIDC request variables: add "id-token: write" to the job permissions.');
    process.exit(1);
  }
  const audience = process.argv[2] || 'brindlewick-lab-demo';
  const response = await fetch(`${url}&audience=${encodeURIComponent(audience)}`, {
    headers: { Authorization: `Bearer ${requestToken}` },
  });
  if (!response.ok) throw new Error(`Token request failed: HTTP ${response.status}`);
  const { value: jwt } = await response.json();

  // A JWT is header.payload.signature; only the payload is decoded and printed.
  const claims = JSON.parse(Buffer.from(jwt.split('.')[1], 'base64url').toString('utf8'));
  const keep = ['iss', 'aud', 'sub', 'repository', 'repository_owner', 'repository_visibility',
    'ref', 'ref_type', 'environment', 'event_name', 'workflow_ref', 'job_workflow_ref', 'runner_environment'];
  for (const name of keep) {
    if (claims[name] !== undefined) console.log(`${name.padEnd(22)} ${claims[name]}`);
  }
  console.log(`expires in about ${Math.round((claims.exp - Date.now() / 1000) / 60)} minutes`);
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
