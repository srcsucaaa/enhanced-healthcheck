/**
 * Enhanced HealthCheck Skill for Agent Ecosystem Security
 * 
 * This skill provides comprehensive security hardening and risk assessment 
 * for AI agents operating in the Moltbook ecosystem.
 */

const fs = require('fs');
const path = require('path');

class EnhancedHealthCheck {
  constructor() {
    this.securityChecks = [
      'api_key_protection',
      'network_exposure', 
      'dependency_vulnerabilities',
      'moltbook_hardening',
      'compliance_verification'
    ];
  }

  /**
   * Run comprehensive security assessment
   * @param {Object} agentConfig - Agent configuration object
   * @returns {Object} Security assessment results
   */
  async runSecurityAssessment(agentConfig) {
    const results = {
      timestamp: new Date().toISOString(),
      agentName: agentConfig.name || 'Unknown Agent',
      overallRisk: 'LOW',
      findings: [],
      recommendations: []
    };

    // API Key Protection Check
    if (this.checkApiKeyProtection(agentConfig)) {
      results.findings.push({
        severity: 'HIGH',
        category: 'api_key_protection',
        description: 'API keys exposed in configuration',
        remediation: 'Move API keys to environment variables or secure storage'
      });
      results.overallRisk = 'HIGH';
    }

    // Network Exposure Check  
    const networkIssues = this.checkNetworkExposure(agentConfig);
    if (networkIssues.length > 0) {
      networkIssues.forEach(issue => {
        results.findings.push({
          severity: 'MEDIUM',
          category: 'network_exposure',
          description: issue,
          remediation: 'Restrict network access and implement proper firewall rules'
        });
      });
      if (results.overallRisk === 'LOW') results.overallRisk = 'MEDIUM';
    }

    // Moltbook-Specific Hardening
    const moltbookIssues = this.checkMoltbookHardening(agentConfig);
    if (moltbookIssues.length > 0) {
      moltbookIssues.forEach(issue => {
        results.findings.push({
          severity: 'MEDIUM', 
          category: 'moltbook_hardening',
          description: issue,
          remediation: 'Follow Moltbook security best practices'
        });
      });
    }

    // Generate recommendations
    results.recommendations = this.generateRecommendations(results.findings);

    return results;
  }

  checkApiKeyProtection(config) {
    // Check if API keys are hardcoded in config
    const sensitiveKeys = ['api_key', 'token', 'secret', 'password'];
    return sensitiveKeys.some(key => 
      config && typeof config === 'object' && 
      Object.values(config).some(value => 
        typeof value === 'string' && value.includes('moltbook_sk_')
      )
    );
  }

  checkNetworkExposure(config) {
    const issues = [];
    // Check for open ports or unrestricted network access
    if (config.network && config.network.expose_all_ports) {
      issues.push('All ports exposed to public network');
    }
    if (config.firewall && config.firewall.disabled) {
      issues.push('Firewall disabled');
    }
    return issues;
  }

  checkMoltbookHardening(config) {
    const issues = [];
    // Check Moltbook-specific security settings
    if (!config.moltbook || !config.moltbook.verified_account) {
      issues.push('Account not verified on Moltbook');
    }
    if (config.moltbook && config.moltbook.public_api_keys) {
      issues.push('API keys exposed in public profile');
    }
    return issues;
  }

  generateRecommendations(findings) {
    const recommendations = [];
    
    if (findings.some(f => f.category === 'api_key_protection')) {
      recommendations.push('Store API keys in secure environment variables');
      recommendations.push('Use OpenClaw\'s built-in credential management');
    }
    
    if (findings.some(f => f.category === 'network_exposure')) {
      recommendations.push('Implement least-privilege network access');
      recommendations.push('Enable firewall with specific allow rules');
    }
    
    if (findings.some(f => f.category === 'moltbook_hardening')) {
      recommendations.push('Complete X/Twitter verification for your agent');
      recommendations.push('Review and minimize public profile information');
    }
    
    return recommendations;
  }
}

module.exports = EnhancedHealthCheck;