import { createClient } from "@supabase/supabase-js";

const [email, role] = process.argv.slice(2);
if (!email || !["owner", "admin", "cashier"].includes(role)) {
  throw new Error("Pemakaian: node set-role.mjs <email> <owner|admin|cashier>");
}

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { autoRefreshToken: false, persistSession: false } },
);

const { data, error } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
if (error) throw error;

const user = data.users.find((item) => item.email?.toLowerCase() === email.toLowerCase());
if (!user) throw new Error(`Akun Auth tidak ditemukan: ${email}`);

const { error: updateError } = await supabase.auth.admin.updateUserById(user.id, {
  app_metadata: { ...user.app_metadata, role },
});
if (updateError) throw updateError;

console.log(`Role ${role} berhasil dipasang untuk ${email}`);