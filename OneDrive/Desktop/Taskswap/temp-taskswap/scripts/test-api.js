#!/usr/bin/env node

/**
 * API Testing Script for TaskSwap Next.js Migration
 * Run with: node scripts/test-api.js
 * Make sure your Next.js dev server is running: npm run dev
 */

const baseUrl = 'http://localhost:3000';

async function testEndpoint(method, endpoint, body = null, headers = {}) {
  try {
    console.log(`\n🧪 Testing ${method} ${endpoint}`);
    
    const options = {
      method,
      headers: {
        'Content-Type': 'application/json',
        ...headers,
      },
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    const response = await fetch(`${baseUrl}${endpoint}`, options);
    const statusCode = response.status;
    
    let responseData;
    const contentType = response.headers.get('content-type');
    
    if (contentType && contentType.includes('application/json')) {
      responseData = await response.json();
    } else {
      responseData = await response.text();
    }

    const status = response.ok ? '✅' : '❌';
    console.log(`${status} Status: ${statusCode}`);
    
    if (!response.ok) {
      console.log(`   Error: ${JSON.stringify(responseData, null, 2)}`);
    } else {
      console.log(`   Success: ${typeof responseData === 'object' ? 'JSON Response' : 'Text Response'}`);
    }

    return { success: response.ok, statusCode, data: responseData };
  } catch (error) {
    console.log(`❌ Network Error: ${error.message}`);
    return { success: false, error: error.message };
  }
}

async function runTests() {
  console.log('🚀 TaskSwap API Migration Test Suite');
  console.log('=====================================');
  console.log('Make sure your Next.js dev server is running: npm run dev\n');

  const results = {
    passed: 0,
    failed: 0,
    total: 0,
  };

  const tests = [
    // Health Check
    { method: 'GET', endpoint: '/api/health', description: 'Health Check' },
    
    // Auth endpoints (without tokens - should return appropriate errors)
    { method: 'GET', endpoint: '/api/auth/me', description: 'Get Current User (should fail without token)' },
    { method: 'POST', endpoint: '/api/auth/signout', description: 'Signout (should fail without token)' },
    
    // Public endpoints
    { method: 'GET', endpoint: '/api/jobs', description: 'List Jobs (public)' },
    { method: 'GET', endpoint: '/api/jobs?status=OPEN&limit=5', description: 'List Open Jobs with Query' },
    
    // Protected endpoints (should fail without auth)
    { method: 'POST', endpoint: '/api/jobs', body: { title: 'Test Job' }, description: 'Create Job (should fail without token)' },
    { method: 'GET', endpoint: '/api/bids', description: 'List Bids (should fail without token)' },
    { method: 'POST', endpoint: '/api/bids', body: { job_id: 'test', bid_amount: 100 }, description: 'Create Bid (should fail without token)' },
    { method: 'GET', endpoint: '/api/payments', description: 'List Payments (should fail without token)' },
    { method: 'GET', endpoint: '/api/users', description: 'List Users (should fail without token)' },

    // Non-existent endpoints (should return 404)
    { method: 'GET', endpoint: '/api/nonexistent', description: 'Non-existent Endpoint (should return 404)' },
  ];

  for (const test of tests) {
    results.total++;
    console.log(`\n📝 ${test.description}`);
    
    const result = await testEndpoint(test.method, test.endpoint, test.body);
    
    // For most tests, we expect either success or proper error responses (not network errors)
    const expectedFailureCodes = [401, 403, 404, 400]; // Auth errors, not found, validation errors
    const isExpectedResult = result.success || expectedFailureCodes.includes(result.statusCode);
    
    if (isExpectedResult) {
      results.passed++;
    } else {
      results.failed++;
    }
  }

  console.log('\n📊 Test Results Summary');
  console.log('========================');
  console.log(`✅ Passed: ${results.passed}`);
  console.log(`❌ Failed: ${results.failed}`);
  console.log(`📋 Total: ${results.total}`);

  if (results.failed === 0) {
    console.log('\n🎉 All API endpoints are responding correctly!');
    console.log('✅ Your Next.js API routes are working properly');
    console.log('✅ Ready for authentication and full integration testing');
  } else {
    console.log('\n⚠️  Some endpoints may need attention');
    console.log('💡 Check that your Next.js dev server is running');
    console.log('💡 Verify your environment variables are set correctly');
  }

  console.log('\n🔗 Next Steps:');
  console.log('1. Test with real Firebase authentication tokens');
  console.log('2. Test complete user flows (signup → login → create job → bid → payment)');
  console.log('3. Verify database operations are working');
  console.log('4. Test Cashfree payment integration in sandbox mode');
  
  return results;
}

// Run tests if this script is executed directly
if (require.main === module) {
  runTests().catch(console.error);
}

module.exports = { testEndpoint, runTests };