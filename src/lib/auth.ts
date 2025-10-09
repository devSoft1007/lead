import { supabase } from '../lib/supabaseClient';

export async function signup(email: string, password: string) {
  const { data, error } = await supabase.auth.signUp({ email, password });
  return { user: data?.user, session: data?.session, error };
}

export async function login(email: string, password: string) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  return { user: data?.user, session: data?.session, error };
}

export async function logout() {
  const { error } = await supabase.auth.signOut();
  return { error };
}
