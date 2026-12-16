import { createClient } from "@supabase/supabase-js";

const [email, role] = process.argv.slice(2);
const allowedRoles = new Set(["owner", "admin", "cashier"]);

if (!email || !allowedRoles.has(role)) {
  throw new Error(
    "Pemakaian: node --env-file=.env.local .\\scripts\\set-role.mjs <email> <owner|admin|cashier>",
  );
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!supabaseUrl || !serviceRoleKey) {
  throw new Error(
    "NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY harus tersedia di environment.",
  );
}

const supabase = createClient(supabaseUrl, serviceRoleKey, {
  auth: { autoRefreshToken: false, persistSession: false },
});

const { data, error } = await supabase.auth.admin.listUsers({ page: 1, perPage: 1000 });
if (error) throw error;

const user = data.users.find(
  (candidate) => candidate.email?.toLowerCase() === email.toLowerCase(),
);
if (!user) throw new Error(`Pengguna Auth tidak ditemukan: ${email}`);

const existingAppMetadata =
  user.app_metadata && typeof user.app_metadata === "object" ? user.app_metadata : {};
const { error: updateError } = await supabase.auth.admin.updateUserById(user.id, {
  app_metadata: { ...existingAppMetadata, role },
});
if (updateError) throw updateError;

console.log(`Role ${role} berhasil dipasang untuk ${email}.`);
