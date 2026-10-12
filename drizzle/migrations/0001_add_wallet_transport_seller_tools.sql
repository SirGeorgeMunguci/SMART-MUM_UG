CREATE TABLE public.wallet_entries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  entry_type text NOT NULL CHECK (entry_type IN ('income', 'expense', 'saving')),
  title text NOT NULL CHECK (char_length(title) BETWEEN 1 AND 100),
  category text NOT NULL CHECK (char_length(category) BETWEEN 1 AND 60),
  amount_ugx integer NOT NULL CHECK (amount_ugx > 0),
  target_date date,
  created_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.wallet_entries TO authenticated;
GRANT ALL ON public.wallet_entries TO service_role;
ALTER TABLE public.wallet_entries ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own wallet entries" ON public.wallet_entries FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users create own wallet entries" ON public.wallet_entries FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own wallet entries" ON public.wallet_entries FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own wallet entries" ON public.wallet_entries FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE INDEX wallet_entries_user_created_idx ON public.wallet_entries (user_id, created_at DESC);

CREATE TABLE public.transport_bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  reference text NOT NULL UNIQUE CHECK (char_length(reference) BETWEEN 6 AND 24),
  pickup text NOT NULL CHECK (char_length(pickup) BETWEEN 2 AND 120),
  destination text NOT NULL CHECK (char_length(destination) BETWEEN 2 AND 120),
  travel_date date NOT NULL,
  travel_time time NOT NULL,
  transport_type text NOT NULL CHECK (transport_type IN ('shared_van', 'private_car', 'ambulance')),
  passengers smallint NOT NULL CHECK (passengers BETWEEN 1 AND 6),
  reserved_seats smallint NOT NULL CHECK (reserved_seats BETWEEN 1 AND 6),
  fare_ugx integer NOT NULL CHECK (fare_ugx >= 0),
  status text NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'completed', 'cancelled')),
  notes text NOT NULL DEFAULT '' CHECK (char_length(notes) <= 500),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.transport_bookings TO authenticated;
GRANT ALL ON public.transport_bookings TO service_role;
ALTER TABLE public.transport_bookings ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own transport bookings" ON public.transport_bookings FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users create own transport bookings" ON public.transport_bookings FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own transport bookings" ON public.transport_bookings FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own transport bookings" ON public.transport_bookings FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE INDEX transport_bookings_user_date_idx ON public.transport_bookings (user_id, travel_date DESC);

CREATE TABLE public.seller_products (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  name text NOT NULL CHECK (char_length(name) BETWEEN 2 AND 120),
  category text NOT NULL CHECK (char_length(category) BETWEEN 2 AND 60),
  price_ugx integer NOT NULL CHECK (price_ugx > 0),
  stock integer NOT NULL DEFAULT 0 CHECK (stock >= 0),
  status text NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.seller_products TO authenticated;
GRANT ALL ON public.seller_products TO service_role;
ALTER TABLE public.seller_products ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own seller products" ON public.seller_products FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users create own seller products" ON public.seller_products FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own seller products" ON public.seller_products FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own seller products" ON public.seller_products FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE INDEX seller_products_user_updated_idx ON public.seller_products (user_id, updated_at DESC);

CREATE TABLE public.seller_orders (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL,
  reference text NOT NULL CHECK (char_length(reference) BETWEEN 6 AND 24),
  customer_name text NOT NULL CHECK (char_length(customer_name) BETWEEN 2 AND 100),
  item_name text NOT NULL CHECK (char_length(item_name) BETWEEN 2 AND 120),
  quantity smallint NOT NULL CHECK (quantity BETWEEN 1 AND 99),
  total_ugx integer NOT NULL CHECK (total_ugx > 0),
  status text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'processing', 'ready', 'completed', 'cancelled')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now(),
  UNIQUE (user_id, reference)
);
GRANT SELECT, INSERT, UPDATE, DELETE ON public.seller_orders TO authenticated;
GRANT ALL ON public.seller_orders TO service_role;
ALTER TABLE public.seller_orders ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Users read own seller orders" ON public.seller_orders FOR SELECT TO authenticated USING (auth.uid() = user_id);
CREATE POLICY "Users create own seller orders" ON public.seller_orders FOR INSERT TO authenticated WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users update own seller orders" ON public.seller_orders FOR UPDATE TO authenticated USING (auth.uid() = user_id) WITH CHECK (auth.uid() = user_id);
CREATE POLICY "Users delete own seller orders" ON public.seller_orders FOR DELETE TO authenticated USING (auth.uid() = user_id);
CREATE INDEX seller_orders_user_status_idx ON public.seller_orders (user_id, status, created_at DESC);