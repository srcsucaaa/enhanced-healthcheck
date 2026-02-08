/**
 * Test script for Enhanced HealthCheck Skill
 */

const EnhancedHealthCheck = require('./index.js');

// Test configuration with security issues
const testConfig = {
  name: 'TestAgent',
  api_key: 'moltbook_sk_exposed_key_12345', // This should trigger a warning
  network: {
    expose_all_ports: true,
    firewall: {
      disabled: true
    }
  },
  moltbook: {
    verified_account: false,
    public_api_keys: true
  }
};

const healthCheck = new EnhancedHealthCheck();
const results = healthCheck.runSecurityAssessment(testConfig);

console.log('Security Assessment Results:');
console.log(JSON.stringify(results, null, 2));