// Demo credentials
const DEMO_EMAIL = 'demo@example.com';
const DEMO_PASSWORD = 'demo123';

export async function signup(email: string, password: string) {
  // For demo purposes, just return success
  return { 
    user: { id: 'demo-user', email }, 
    session: { access_token: 'demo-token' }, 
    error: null 
  };
}

export async function login(email: string, password: string) {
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

export async function logout() {
  // Clear demo session from sessionStorage
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('demo-session');
  }
  return { error: null };
}
