// Demo credentials
const DEMO_EMAIL = 'demo@example.com';
const DEMO_PASSWORD = 'demo123';

// Types for auth responses
interface AuthUser {
  id: string;
  email: string;
}

interface AuthSession {
  access_token: string;
}

interface AuthError {
  message: string;
}

interface AuthResponse {
  user: AuthUser | null;
  session: AuthSession | null;
  error: AuthError | null;
}

export async function signup(email: string, _password: string): Promise<AuthResponse> {
  // For demo purposes, just return success and store session
  if (typeof window !== 'undefined') {
    sessionStorage.setItem('demo-session', JSON.stringify({
      user: { id: 'demo-user', email },
      access_token: 'demo-token'
    }));
  }
  
  return { 
    user: { id: 'demo-user', email }, 
    session: { access_token: 'demo-token' }, 
    error: null 
  };
}

export async function login(email: string, password: string): Promise<AuthResponse> {
  // Check if credentials match demo credentials
  if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
    // Create a demo session in sessionStorage
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('demo-session', JSON.stringify({
        user: { id: 'demo-user', email: DEMO_EMAIL },
        access_token: 'demo-token'
      }));
    }
    
    return { 
      user: { id: 'demo-user', email: DEMO_EMAIL }, 
      session: { access_token: 'demo-token' }, 
      error: null 
    };
  } else {
    return { 
      user: null, 
      session: null, 
      error: { message: 'Invalid email or password. Please use demo credentials.' } 
    };
  }
}

export async function logout(): Promise<{ error: AuthError | null }> {
  // Clear demo session from sessionStorage
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('demo-session');
  }
  return { error: null };
}
