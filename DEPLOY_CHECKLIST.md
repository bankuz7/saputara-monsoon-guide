# Final deployment checklist

1. Put the Supabase project URL and publishable key in `js/config.js`.
2. Create your Supabase Auth admin user.
3. Configure RLS so only the admin can read analytics.
4. Put the UPI QR image at `assets/upi-qr.png` and use the donation section.
5. Deploy the static project to Vercel.
6. Open `/admin.html` and verify analytics.
7. Test the public site on mobile and desktop.

Never put a Supabase service-role/secret key in frontend files.
