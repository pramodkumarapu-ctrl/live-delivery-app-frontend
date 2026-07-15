
// app/types/user.ts

export interface User {
  id: string;
  created_at: string; // timestamp

  name: string;
  email: string;
  phone: string;

  role: string;
  password: string;

  is_premium: boolean;
}