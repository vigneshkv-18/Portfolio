#!/usr/bin/env python3
"""
Backend API Testing for QA Portfolio Website
Tests all backend endpoints including content API, portfolio API, and contact form
"""

import requests
import json
import os
from datetime import datetime
import uuid

# Get base URL from environment - using localhost for testing due to external routing issues
BASE_URL = "http://localhost:3000"
API_BASE = f"{BASE_URL}/api"

class BackendTester:
    def __init__(self):
        self.results = []
        self.passed = 0
        self.failed = 0
        
    def log_result(self, test_name, success, message, response_data=None):
        """Log test result"""
        result = {
            'test': test_name,
            'success': success,
            'message': message,
            'timestamp': datetime.now().isoformat(),
            'response_data': response_data
        }
        self.results.append(result)
        
        if success:
            self.passed += 1
            print(f"✅ {test_name}: {message}")
        else:
            self.failed += 1
            print(f"❌ {test_name}: {message}")
            
    def test_content_api_endpoints(self):
        """Test all content API endpoints"""
        print("\n=== Testing Content API Endpoints ===")
        
        # Test site configuration
        try:
            response = requests.get(f"{API_BASE}/content/site.json", timeout=10)
            if response.status_code == 200:
                data = response.json()
                self.log_result("GET /api/content/site.json", True, 
                              f"Successfully loaded site config with {len(data)} keys", data)
            else:
                self.log_result("GET /api/content/site.json", False, 
                              f"Failed with status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("GET /api/content/site.json", False, f"Request failed: {str(e)}")
            
        # Test page content endpoints
        pages = ['home', 'services', 'about', 'contact']
        for page in pages:
            try:
                response = requests.get(f"{API_BASE}/content/pages/{page}.json", timeout=10)
                if response.status_code == 200:
                    data = response.json()
                    self.log_result(f"GET /api/content/pages/{page}.json", True, 
                                  f"Successfully loaded {page} page content", data)
                else:
                    self.log_result(f"GET /api/content/pages/{page}.json", False, 
                                  f"Failed with status {response.status_code}: {response.text}")
            except Exception as e:
                self.log_result(f"GET /api/content/pages/{page}.json", False, f"Request failed: {str(e)}")
                
    def test_portfolio_api_endpoints(self):
        """Test portfolio API endpoints"""
        print("\n=== Testing Portfolio API Endpoints ===")
        
        # Test portfolio collection listing
        try:
            response = requests.get(f"{API_BASE}/portfolio", timeout=10)
            if response.status_code == 200:
                data = response.json()
                self.log_result("GET /api/portfolio", True, 
                              f"Successfully loaded portfolio collection", data)
                
                # Test specific portfolio items if they exist in the collection
                if 'items' in data and data['items']:
                    for item in data['items'][:2]:  # Test first 2 items
                        if 'slug' in item:
                            self.test_portfolio_item(item['slug'])
                else:
                    # Test known portfolio items directly
                    self.test_portfolio_item('us-tax-portal-stability')
                    self.test_portfolio_item('web-automation-robot-python')
            else:
                self.log_result("GET /api/portfolio", False, 
                              f"Failed with status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("GET /api/portfolio", False, f"Request failed: {str(e)}")
            
    def test_portfolio_item(self, slug):
        """Test specific portfolio item"""
        try:
            response = requests.get(f"{API_BASE}/portfolio/{slug}", timeout=10)
            if response.status_code == 200:
                data = response.json()
                self.log_result(f"GET /api/portfolio/{slug}", True, 
                              f"Successfully loaded portfolio item '{slug}'", data)
            else:
                self.log_result(f"GET /api/portfolio/{slug}", False, 
                              f"Failed with status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result(f"GET /api/portfolio/{slug}", False, f"Request failed: {str(e)}")
            
    def test_contact_form_api(self):
        """Test contact form API with various scenarios"""
        print("\n=== Testing Contact Form API ===")
        
        # Test valid contact form submission
        valid_data = {
            "name": "John Smith",
            "email": "john.smith@example.com",
            "company": "Tech Solutions Inc",
            "country": "United States",
            "message": "I'm interested in your QA automation services for our e-commerce platform.",
            "budget": "$5,000 - $10,000"
        }
        
        try:
            response = requests.post(f"{API_BASE}/contact", 
                                   json=valid_data, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('ok'):
                    self.log_result("POST /api/contact (valid data)", True, 
                                  f"Contact form submitted successfully: {data.get('message')}", data)
                else:
                    self.log_result("POST /api/contact (valid data)", False, 
                                  f"Submission failed: {data.get('error', 'Unknown error')}")
            else:
                self.log_result("POST /api/contact (valid data)", False, 
                              f"Failed with status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("POST /api/contact (valid data)", False, f"Request failed: {str(e)}")
            
        # Test missing required fields
        invalid_data = {
            "name": "Jane Doe",
            "company": "Test Company"
            # Missing email and message
        }
        
        try:
            response = requests.post(f"{API_BASE}/contact", 
                                   json=invalid_data, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            if response.status_code == 400:
                data = response.json()
                self.log_result("POST /api/contact (missing fields)", True, 
                              f"Correctly rejected invalid data: {data.get('error')}", data)
            else:
                self.log_result("POST /api/contact (missing fields)", False, 
                              f"Should have returned 400, got {response.status_code}")
        except Exception as e:
            self.log_result("POST /api/contact (missing fields)", False, f"Request failed: {str(e)}")
            
        # Test invalid email format
        invalid_email_data = {
            "name": "Bob Wilson",
            "email": "invalid-email-format",
            "message": "Test message"
        }
        
        try:
            response = requests.post(f"{API_BASE}/contact", 
                                   json=invalid_email_data, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            if response.status_code == 400:
                data = response.json()
                self.log_result("POST /api/contact (invalid email)", True, 
                              f"Correctly rejected invalid email: {data.get('error')}", data)
            else:
                self.log_result("POST /api/contact (invalid email)", False, 
                              f"Should have returned 400, got {response.status_code}")
        except Exception as e:
            self.log_result("POST /api/contact (invalid email)", False, f"Request failed: {str(e)}")
            
    def test_additional_endpoints(self):
        """Test additional endpoints like search and newsletter"""
        print("\n=== Testing Additional Endpoints ===")
        
        # Test search endpoint
        try:
            response = requests.get(f"{API_BASE}/search?q=automation", timeout=10)
            if response.status_code == 200:
                data = response.json()
                self.log_result("GET /api/search", True, 
                              f"Search returned {len(data.get('results', []))} results", data)
            else:
                self.log_result("GET /api/search", False, 
                              f"Failed with status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("GET /api/search", False, f"Request failed: {str(e)}")
            
        # Test newsletter subscription
        newsletter_data = {
            "email": f"test.{uuid.uuid4().hex[:8]}@example.com"
        }
        
        try:
            response = requests.post(f"{API_BASE}/newsletter", 
                                   json=newsletter_data, 
                                   headers={'Content-Type': 'application/json'},
                                   timeout=10)
            if response.status_code == 200:
                data = response.json()
                if data.get('ok'):
                    self.log_result("POST /api/newsletter", True, 
                                  f"Newsletter subscription successful: {data.get('message')}", data)
                else:
                    self.log_result("POST /api/newsletter", False, 
                                  f"Subscription failed: {data.get('error', 'Unknown error')}")
            else:
                self.log_result("POST /api/newsletter", False, 
                              f"Failed with status {response.status_code}: {response.text}")
        except Exception as e:
            self.log_result("POST /api/newsletter", False, f"Request failed: {str(e)}")
            
    def test_error_handling(self):
        """Test error handling for non-existent endpoints and content"""
        print("\n=== Testing Error Handling ===")
        
        # Test non-existent content
        try:
            response = requests.get(f"{API_BASE}/content/pages/nonexistent.json", timeout=10)
            if response.status_code == 404:
                self.log_result("GET /api/content/pages/nonexistent.json", True, 
                              "Correctly returned 404 for non-existent content")
            else:
                self.log_result("GET /api/content/pages/nonexistent.json", False, 
                              f"Should have returned 404, got {response.status_code}")
        except Exception as e:
            self.log_result("GET /api/content/pages/nonexistent.json", False, f"Request failed: {str(e)}")
            
        # Test non-existent portfolio item
        try:
            response = requests.get(f"{API_BASE}/portfolio/nonexistent-item", timeout=10)
            if response.status_code == 404:
                self.log_result("GET /api/portfolio/nonexistent-item", True, 
                              "Correctly returned 404 for non-existent portfolio item")
            else:
                self.log_result("GET /api/portfolio/nonexistent-item", False, 
                              f"Should have returned 404, got {response.status_code}")
        except Exception as e:
            self.log_result("GET /api/portfolio/nonexistent-item", False, f"Request failed: {str(e)}")
            
        # Test unsupported HTTP method
        try:
            response = requests.put(f"{API_BASE}/contact", 
                                  json={"test": "data"}, 
                                  headers={'Content-Type': 'application/json'},
                                  timeout=10)
            if response.status_code == 405:
                self.log_result("PUT /api/contact", True, 
                              "Correctly returned 405 for unsupported method")
            else:
                self.log_result("PUT /api/contact", False, 
                              f"Should have returned 405, got {response.status_code}")
        except Exception as e:
            self.log_result("PUT /api/contact", False, f"Request failed: {str(e)}")
            
    def run_all_tests(self):
        """Run all backend tests"""
        print(f"🚀 Starting Backend API Tests for: {BASE_URL}")
        print(f"API Base URL: {API_BASE}")
        print("=" * 60)
        
        self.test_content_api_endpoints()
        self.test_portfolio_api_endpoints()
        self.test_contact_form_api()
        self.test_additional_endpoints()
        self.test_error_handling()
        
        print("\n" + "=" * 60)
        print(f"📊 Test Results Summary:")
        print(f"✅ Passed: {self.passed}")
        print(f"❌ Failed: {self.failed}")
        print(f"📈 Success Rate: {(self.passed / (self.passed + self.failed) * 100):.1f}%")
        
        return self.results

def main():
    """Main function to run backend tests"""
    tester = BackendTester()
    results = tester.run_all_tests()
    
    # Save detailed results to file
    with open('/app/backend_test_results.json', 'w') as f:
        json.dump(results, f, indent=2)
    
    print(f"\n📄 Detailed results saved to: /app/backend_test_results.json")
    
    # Return exit code based on test results
    return 0 if tester.failed == 0 else 1

if __name__ == "__main__":
    exit(main())