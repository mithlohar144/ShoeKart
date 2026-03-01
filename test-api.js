const http = require('http');
const fs = require('fs');

const testEndpoints = [
    { path: '/api/v1/', method: 'GET' },
    { path: '/api/v1/product/featured', method: 'GET' },
    { path: '/api/v1/product/filter', method: 'GET' },
    { path: '/api/v1/product/filterOptions', method: 'GET' },
    { path: '/api/v1/product/options', method: 'GET' },
    { path: '/api/v1/admin/dashboard-stats', method: 'GET' },
    { path: '/api/v1/category', method: 'GET' },
    { path: '/api/v1/brands', method: 'GET' }
];

async function checkEndpoints() {
    let output = '';
    for (let ep of testEndpoints) {
        const options = {
            hostname: 'localhost',
            port: 5000,
            path: ep.path,
            method: ep.method
        };

        await new Promise((resolve) => {
            const req = http.request(options, (res) => {
                let errStr = '';
                res.on('data', chunk => errStr += chunk);
                res.on('end', () => {
                    let str = `[${ep.method}] ${ep.path.padEnd(35)} -> Status: ${res.statusCode} | body: ${errStr.substring(0, 80)}`;
                    output += str + '\n';
                    resolve();
                });
            });

            req.on('error', (err) => {
                output += `[${ep.method}] ${ep.path.padEnd(35)} -> ERROR: ${err.message}\n`;
                resolve();
            });

            req.end();
        });
    }
    fs.writeFileSync('api_test_results.log', output, 'utf8');
}

checkEndpoints();
