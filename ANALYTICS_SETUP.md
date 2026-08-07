# Analytics setup

1. Create a Supabase Auth user for yourself.
2. Put the project's URL and publishable/anon key in `js/config.js`.
3. Do NOT put a service_role/secret key in the browser.
4. Restrict `page_views` and `admin_analytics` to your authenticated admin account with RLS.
5. Deploy the static site. Open `/admin.html` to sign in.

The public site only calls the `record_page_view` RPC. The raw analytics table is not exposed to anonymous users.
