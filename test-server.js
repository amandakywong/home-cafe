// Simple test to verify Vite is working
// Run: node test-server.js

const http = require('http');

const options = {
  hostname: 'localhost',
  port: 5173,
  path: '/',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers:`, res.headers);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response received');
    if (data.includes('root')) {
      console.log('✅ Server is working! HTML contains root div');
    } else {
      console.log('❌ Server response unexpected');
      console.log('First 200 chars:', data.substring(0, 200));
    }
  });
});

req.on('error', (e) => {
  console.error(`❌ Problem with request: ${e.message}`);
  console.log('Make sure npm run dev is running!');
});

req.end();
