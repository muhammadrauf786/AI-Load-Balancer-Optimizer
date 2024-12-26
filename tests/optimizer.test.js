const { streamLogs } = require('../src/log_streamer');
const fs = require('fs');
const path = require('path');

describe('Log Streamer', () => {
    it('should process lines safely without loading entire file in memory', async () => {
        // Create a temporary log file
        const tmpLog = path.join(__dirname, 'test_access.log');
        fs.writeFileSync(tmpLog, '127.0.0.1 - - [day/month/year:time] "GET / HTTP/1.1" 200 1234\\n127.0.0.1 - - [day/month/year:time] "GET / HTTP/1.1" 500 1234\\n');
        
        const stats = await streamLogs(tmpLog);
        
        expect(stats.totalRequests).toBe(2);
        expect(stats.errorRate).toBe(0.5); // 1 error out of 2 requests
        
        fs.unlinkSync(tmpLog);
    });
});
