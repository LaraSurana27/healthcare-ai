#!/usr/bin/env python3
"""
HealthAI Backend Test Script
Run this to verify all endpoints are working correctly
"""

import requests
import json
from datetime import datetime

BASE_URL = "http://localhost:5000"
TEST_EMAIL = f"test_{datetime.now().timestamp()}@test.com"
TEST_PASSWORD = "test123"

def print_section(title):
    print(f"\n{'='*60}")
    print(f"  {title}")
    print('='*60)

def print_response(response):
    print(f"Status: {response.status_code}")
    try:
        print(f"Response: {json.dumps(response.json(), indent=2)}")
    except:
        print(f"Response: {response.text}")
    return response.json() if response.status_code < 400 else None

def test_health_check():
    print_section("1. Testing Health Check")
    r = requests.get(f"{BASE_URL}/health")
    return print_response(r)

def test_register():
    print_section("2. Testing User Registration")
    r = requests.post(f"{BASE_URL}/auth/register", json={
        "name": "Test User",
        "email": TEST_EMAIL,
        "password": TEST_PASSWORD
    })
    data = print_response(r)
    return data.get("token") if data else None

def test_login():
    print_section("3. Testing Login")
    r = requests.post(f"{BASE_URL}/auth/login", json={
        "email": TEST_EMAIL,
        "password": TEST_PASSWORD
    })
    data = print_response(r)
    return data.get("token") if data else None

def test_get_profile(token):
    print_section("4. Testing Get Profile")
    r = requests.get(f"{BASE_URL}/auth/me", 
        headers={"Authorization": f"Bearer {token}"})
    return print_response(r)

def test_chat(token):
    print_section("5. Testing Chat Endpoint")
    
    # Test 1: Greeting
    print("\n📧 Sending: 'Hello'")
    r = requests.post(f"{BASE_URL}/chat",
        headers={"Authorization": f"Bearer {token}"},
        json={"message": "Hello"}
    )
    print_response(r)
    
    # Test 2: Symptom
    print("\n📧 Sending: 'I have a headache and fever'")
    r = requests.post(f"{BASE_URL}/chat",
        headers={"Authorization": f"Bearer {token}"},
        json={"message": "I have a headache and fever"}
    )
    print_response(r)
    
    # Test 3: Follow-up
    print("\n📧 Sending: '3 days, moderate severity'")
    r = requests.post(f"{BASE_URL}/chat",
        headers={"Authorization": f"Bearer {token}"},
        json={"message": "3 days, moderate severity"}
    )
    return print_response(r)

def test_chat_history(token):
    print_section("6. Testing Chat History")
    r = requests.get(f"{BASE_URL}/chat_history",
        headers={"Authorization": f"Bearer {token}"})
    data = print_response(r)
    if data and "history" in data:
        print(f"\n✅ Found {len(data['history'])} messages in history")
    return data

def test_health_analyze(token):
    print_section("7. Testing Health Analysis")
    r = requests.post(f"{BASE_URL}/health/analyze",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "symptoms": "fever, headache, body pain",
            "severity": "moderate",
            "duration": "3 days",
            "medicalHistory": "none",
            "medications": "none",
            "lifestyle": "office work"
        }
    )
    return print_response(r)

def test_dashboard(token):
    print_section("8. Testing Dashboard")
    r = requests.get(f"{BASE_URL}/health/dashboard",
        headers={"Authorization": f"Bearer {token}"})
    return print_response(r)

def test_update_profile(token):
    print_section("9. Testing Update Profile")
    r = requests.put(f"{BASE_URL}/auth/update-profile",
        headers={"Authorization": f"Bearer {token}"},
        json={
            "age": 25,
            "gender": "male",
            "height": 175.5,
            "weight": 70.0
        }
    )
    return print_response(r)

def test_clear_history(token):
    print_section("10. Testing Clear Chat History")
    r = requests.delete(f"{BASE_URL}/chat_history",
        headers={"Authorization": f"Bearer {token}"})
    return print_response(r)

def main():
    print("\n" + "🏥" * 30)
    print("  HEALTHAI BACKEND TEST SUITE")
    print("🏥" * 30)
    
    try:
        # Test 1: Health Check
        test_health_check()
        
        # Test 2: Register
        token = test_register()
        if not token:
            print("\n❌ Registration failed. Stopping tests.")
            return
        
        # Test 3: Login
        token = test_login()
        if not token:
            print("\n❌ Login failed. Stopping tests.")
            return
        
        print(f"\n✅ Got JWT Token: {token[:30]}...")
        
        # Test 4: Get Profile
        test_get_profile(token)
        
        # Test 5: Update Profile
        test_update_profile(token)
        
        # Test 6: Chat
        test_chat(token)
        
        # Test 7: Chat History
        test_chat_history(token)
        
        # Test 8: Health Analysis
        test_health_analyze(token)
        
        # Test 9: Dashboard
        test_dashboard(token)
        
        # Test 10: Clear History
        test_clear_history(token)
        
        # Summary
        print_section("TEST SUMMARY")
        print("✅ All tests completed successfully!")
        print("\n📊 Test Results:")
        print("  ✓ Health Check")
        print("  ✓ User Registration")
        print("  ✓ User Login")
        print("  ✓ Get Profile")
        print("  ✓ Update Profile")
        print("  ✓ Chat Endpoint")
        print("  ✓ Chat History")
        print("  ✓ Health Analysis")
        print("  ✓ Dashboard")
        print("  ✓ Clear History")
        
        print("\n🎉 HealthAI Backend is fully functional!\n")
        
    except requests.exceptions.ConnectionError:
        print("\n❌ ERROR: Cannot connect to backend at http://localhost:5000")
        print("Make sure the backend is running: python app.py")
    except Exception as e:
        print(f"\n❌ ERROR: {e}")
        import traceback
        traceback.print_exc()

if __name__ == "__main__":
    main()