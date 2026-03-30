const BASE_URL = "https://smart-system-attendance-production-d4bd.up.railway.app";
const email = "test_admin_" + Date.now() + "@beready.com.eg";
const password = "Password123!";

async function runTests() {
  console.log("=== Testing API Endpoints ===");
  try {
    // 1. Test Signup
    console.log(`\n1. Testing Signup (POST /api/auth/signup) with ${email}...`);
    const signupRes = await fetch(`${BASE_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: "Admin Test", email, password, role: "admin" })
    });
    const signupData = await signupRes.text();
    console.log(`Status: ${signupRes.status}, Response: ${signupData.substring(0, 100)}...`);

    // 2. Test Login
    console.log(`\n2. Testing Login (POST /api/auth/login) with ${email}...`);
    const loginRes = await fetch(`${BASE_URL}/api/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    
    let token = null;
    let loginDataText = await loginRes.text();
    console.log(`Status: ${loginRes.status}, Response: ${loginDataText.substring(0, 100)}...`);
    
    try {
      const loginData = JSON.parse(loginDataText);
      token = loginData.token || null;
    } catch(e) {}

    // 3. Test Get Employees
    console.log(`\n3. Testing Get Employees (GET /api/admin/employees)...`);
    const headers = { "Content-Type": "application/json" };
    if (token) headers["Authorization"] = `Bearer ${token}`;
    
    const empRes = await fetch(`${BASE_URL}/api/admin/employees`, {
      method: "GET",
      headers
    });
    const empData = await empRes.text();
    console.log(`Status: ${empRes.status}, Response: ${empData.substring(0, 100)}...`);

  } catch (err) {
    console.error("Test failed with error:", err.message);
  }
}

runTests();
