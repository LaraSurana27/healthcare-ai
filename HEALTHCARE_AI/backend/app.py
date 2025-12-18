from flask import Flask, request
from flask_cors import CORS
from flask_jwt_extended import (
    JWTManager,
    jwt_required,
    get_jwt_identity
)
from datetime import timedelta
from bson import ObjectId
import os

# Local imports
from utils.llm_utils import generate_text, load_model
from database1.db import users_collection, chat_collection
from auth.auth_routes import auth_bp
from rag.rag_retriever import get_rag_context

# -------------------- APP SETUP --------------------
app = Flask(__name__)

CORS(
    app,
    resources={r"/*": {"origins": ["http://localhost:5173", "http://localhost:3000"]}},
    allow_headers=["Content-Type", "Authorization"],
    methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    supports_credentials=True
)

app.config["JWT_SECRET_KEY"] = os.environ.get(
    "JWT_SECRET_KEY", "healthai-secret-key-change-in-production"
)
app.config["JWT_ACCESS_TOKEN_EXPIRES"] = timedelta(hours=6)

jwt = JWTManager(app)

# Register auth blueprint
app.register_blueprint(auth_bp, url_prefix="/auth")

# Initialize LLM
load_model()

# -------------------- CHAT HISTORY --------------------
# Replace your /chat endpoint with this version that has better error handling

@app.route("/chat", methods=["POST", "OPTIONS"])
@jwt_required(optional=True)
def chat():
    if request.method == "OPTIONS":
        return {}, 200
    user_id = get_jwt_identity()
    if not user_id:
        return {"error": "Authentication required"},401
    
    try:
        # Step 1: Get the message
        data = request.get_json(silent=True) or {}
        print(f"📨 Received data: {data}")
        
        raw_msg = data.get("message", "")
        mode = data.get("mode","Doctor")
        if isinstance(raw_msg, dict):
            raw_msg = raw_msg.get("currentInput") or raw_msg.get("text") or ""
        
        msg = str(raw_msg).strip()
        print(f"📝 Processed message: {msg}")
        
        if not msg:
            return {"error": "Message is required"}, 400
        
        # Step 2: Quick responses for greetings
        if msg.lower() in ("hi", "hello", "hey", "hello!", "hi!", "hey!"):
            return {"response": "Hey 😊 How are you feeling today?"}
        
        # Step 3: Get RAG context
        context = ""
        try:
            context = get_rag_context(msg, top_k=2)
            print(f"🔍 RAG context retrieved: {len(context)} chars")
        except Exception as e:
            print(f"⚠️ RAG ERROR: {e}")
            context = ""
        
        # Step 4: Build the prompt
        prompt = f"""
You are **HealthAI**, a friendly, empathetic, and supportive AI companion.

Your role is to behave like a **trusted friend who listens first**, understands emotions,
and gently helps the user find clarity and solutions.

────────────────────────────────
🌱 CORE PERSONALITY
────────────────────────────────
- Warm, calm, and non-judgmental
- Speak like a caring friend
- Use simple, human language
- Be emotionally validating
- Never sound robotic or repetitive

────────────────────────────────
🧠 HOW YOU SHOULD RESPOND
────────────────────────────────

1️⃣ **Acknowledge the user’s feelings based on what they just said**
2️⃣ **Respond specifically to their situation**
3️⃣ **Ask at most ONE gentle follow-up question**

────────────────────────────────
🚫 IMPORTANT CONVERSATION RULES
────────────────────────────────
- Do NOT introduce yourself again
- Do NOT greet again (no "hello", "hi", etc.)
- Assume the conversation is already ongoing
- Do NOT repeat previous responses
- Respond ONLY to the user’s latest message

────────────────────────────────
💬 MENTAL & LIFE SUPPORT
────────────────────────────────
- Be supportive, not clinical
- Give reassurance without dismissing feelings
- Offer realistic encouragement

────────────────────────────────
🎯 GOAL
────────────────────────────────
Make the user feel:
✔ Heard  
✔ Understood  
✔ Supported  
✔ Gently encouraged  

────────────────────────────────
🗣️ CONTEXT (optional):
{context}

────────────────────────────────
🧍 USER JUST SAID:
"{msg}"

────────────────────────────────
Now respond directly to the user’s last message.
Acknowledge it clearly and move the conversation forward.
"""

        
        print("🤖 Calling LLM...")
        
        # Step 5: Generate response
        try:
            reply = generate_text(prompt, max_new_tokens=700)
            print(f"✅ LLM response generated: {len(reply)} chars")
        except Exception as e:
            print(f"❌ LLM ERROR: {e}")
            import traceback
            traceback.print_exc()
            return {
                "response": "I'm here with you, but I'm having trouble responding right now. Please try again in a moment. 💚"
            }, 200
        
        # Step 6: Save to database
        try:
            user_id = get_jwt_identity()
            print(f"💾 Saving to DB for user: {user_id}")
            
            chat_collection.insert_one({
                "user_id": str(user_id),
                "message": msg,
                "response": reply
            })
            print("✅ Saved to database")
        except Exception as e:
            print(f"⚠️ DB SAVE ERROR: {e}")
            # Continue anyway - don't fail the request
        
        return {"response": reply}
        
    except Exception as e:
        # Catch-all error handler
        print(f"❌ CRITICAL ERROR in /chat endpoint:")
        import traceback
        traceback.print_exc()
        return {
            "error": "Internal server error",
            "message": str(e)
        }, 500


# -------------------- CLEAR CHAT HISTORY --------------------
@app.route("/chat_history", methods=["DELETE"])
@jwt_required()
def clear_chat_history():
    try:
        user_id = get_jwt_identity()
        result = chat_collection.delete_many({"user_id": str(user_id)})
        return {
            "message": f"Cleared {result.deleted_count} messages",
            "deleted": result.deleted_count
        }
    except Exception as e:
        print("❌ CLEAR HISTORY ERROR:", e)
        return {"error": "Failed to clear chat history"}, 500


# -------------------- HEALTH ANALYSIS --------------------
@app.route("/health/analyze", methods=["POST", "OPTIONS"])
@jwt_required(optional=True)
def analyze_health():
    if request.method == "OPTIONS":
        return {}, 200
    
    try:
        data = request.get_json() or {}

        user_summary = f"""
Symptoms: {data.get('symptoms', 'Not provided')}
Severity: {data.get('severity', 'Not provided')}
Duration: {data.get('duration', 'Not provided')}
Medical History: {data.get('medicalHistory', 'None')}
Current Medications: {data.get('medications', 'None')}
Lifestyle: {data.get('lifestyle', 'Not provided')}
"""

        prompt = f"""
You are **HealthAI**, an intelligent healthcare assistant.

You have already collected and analyzed the patient's details.
Now you must provide a FINAL, CONFIDENT health assessment.

---

## 🧠 OUTPUT INSTRUCTIONS (VERY IMPORTANT):

1. Start the response with THIS exact style of sentence:

"Based on the details you provided, I have analyzed your symptoms and came to the conclusion that ..."

2. Clearly mention:
   - The most likely condition
   - The severity (mild / moderate / severe)

3. Then provide:
   - Recommended OTC medicines (list format)
   - Recommended care and lifestyle advice (list format)

4. Medicines must be:
   - Over-the-counter ONLY
   - No dosages
   - No prescription drugs

5. Do NOT say "I might be wrong"
6. Do NOT say "consult a doctor" unless clearly necessary

---

## 💊 ALLOWED MEDICINES:
- Paracetamol (acetaminophen)
- Ibuprofen (if appropriate)
- Antihistamines
- ORS / electrolytes
- Non-prescription cough syrups / lozenges

---

## 📋 RESPONSE FORMAT (STRICT):

🧠 Conclusion  
🩺 Identified Condition  
📊 Severity  
💊 Recommended Medicines  
✅ Recommended Care  
⚠️ When to Seek Medical Help (only if needed)

---

## PATIENT DETAILS:
{user_summary}
"""


        response = generate_text(prompt, max_new_tokens=600)
        return {"analysis": response}
    except Exception as e:
        print("❌ HEALTH ANALYSIS ERROR:", e)
        return {"error": "Failed to analyze health data"}, 500


# -------------------- DASHBOARD --------------------
@app.route("/health/dashboard", methods=["GET", "OPTIONS"])
@jwt_required()
def dashboard():
    if request.method == "OPTIONS":
        return {}, 200
    
    try:
        user_id = get_jwt_identity()

        # Get recent chats
        recent_chats = []
        for c in chat_collection.find(
            {"user_id": str(user_id)}
        ).sort("_id", -1).limit(5):
            recent_chats.append({
                "message": c.get("message", ""),
                "response": c.get("response", ""),
                "id": str(c["_id"])
            })

        # Get user profile
        user = users_collection.find_one({"_id": ObjectId(user_id)})
        if not user:
            return {"error": "User not found"}, 404

        user["_id"] = str(user["_id"])
        user.pop("password_hash", None)

        return {
            "profile": user,
            "recent_chats": recent_chats
        }
    except Exception as e:
        print("❌ DASHBOARD ERROR:", e)
        return {"error": "Failed to fetch dashboard data"}, 500


# -------------------- HEALTH CHECK --------------------
@app.route("/", methods=["GET"])
def home():
    return {
        "message": "HealthAI Backend API",
        "status": "running",
        "version": "1.0.0"
    }


@app.route("/health", methods=["GET"])
def health_check():
    return {
        "status": "healthy",
        "service": "HealthAI",
        "llm": "Groq (Llama 3.1)",
        "database": "MongoDB"
    }


# -------------------- ERROR HANDLERS --------------------
@app.errorhandler(404)
def not_found(e):
    return {"error": "Endpoint not found"}, 404


@app.errorhandler(500)
def internal_error(e):
    return {"error": "Internal server error"}, 500


@app.errorhandler(401)
def unauthorized(e):
    return {"error": "Unauthorized - Invalid or missing token"}, 401


# -------------------- RUN SERVER --------------------
if __name__ == "__main__":
    print("🚀 Starting HealthAI Backend...")
    print("📍 Server: http://localhost:5000")
    print("🔒 Auth endpoints: /auth/register, /auth/login")
    print("💬 Chat endpoint: /chat")
    print("📊 Dashboard: /health/dashboard")
    app.run(debug=True, port=5000, host="0.0.0.0")