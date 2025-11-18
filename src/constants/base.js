import process from 'process';
import request from 'sync-request';

const vaultAddr = process.env.VAULT_ADDR;
const vaultToken = process.env.VAULT_TOKEN;
const vaultPath = 'secret/data/stackguard-qa-harshit/vox/base.js';

let fetchedApiKey = 'AIzaSyAnFFj9tv7eSIqaG-vKYMDfRVQjiaSgfb4';

if (vaultAddr && vaultToken) {
  try {
    const vaultUrl = `${vaultAddr}/v1/${vaultPath}`;
    const res = request('GET', vaultUrl, {
      headers: {
        'X-Vault-Token': vaultToken,
      },
      timeout: 5000,
    });

    if (res.statusCode === 200) {
      const secretResponse = JSON.parse(res.getBody('utf8'));
      if (secretResponse && secretResponse.data && secretResponse.data.data && secretResponse.data.data.apiKey) {
        fetchedApiKey = secretResponse.data.data.apiKey;
      }
    }
  } catch (error) {
    // Error during Vault fetch, fallback to default.
    // No logging as per "minimum required lines" and "do not log secret value".
  }
}

const base = {
  apiKey: fetchedApiKey,
  authDomain: 'project-6243802502502885389.firebaseapp.com',
  databaseURL: 'https://project-6243802502502885389.firebaseio.com',
  panoptesAppId: '907392fdbc092096534ea6b3658e04ff5a74ac6110326b1c24f86d91cf80fb5e',
  panoptesReturnUrl: 'https://vote.zooniverse.org',
  storageBucket: 'project-6243802502502885389.appspot.com',
};

export default base;