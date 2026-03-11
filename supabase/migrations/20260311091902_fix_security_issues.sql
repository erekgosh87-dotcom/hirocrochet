/*
  # Fix Security Issues

  1. Add indexes for unindexed foreign keys on order_items
     - Index on order_items.order_id (FK to orders)
     - Index on order_items.product_id (FK to products)

  2. Fix mutable search_path on functions
     - update_updated_at_column: add SET search_path = public
     - verify_admin_password: add SET search_path = public

  3. Fix RLS policies that have always-true WITH CHECK clauses
     - orders INSERT: restrict to valid data (positive amount, COD payment)
     - order_items INSERT: restrict to valid data (positive qty and price)
*/

-- ─── 1. Indexes for foreign keys ───────────────────────────────────────────

CREATE INDEX IF NOT EXISTS idx_order_items_order_id
  ON public.order_items (order_id);

CREATE INDEX IF NOT EXISTS idx_order_items_product_id
  ON public.order_items (product_id);

-- ─── 2. Fix mutable search_path on functions ───────────────────────────────

CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$;

CREATE OR REPLACE FUNCTION public.verify_admin_password(p_username text, p_password text)
RETURNS boolean
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  stored_hash text;
BEGIN
  SELECT password_hash INTO stored_hash
  FROM public.admin_users
  WHERE username = p_username;

  IF stored_hash IS NULL THEN
    RETURN false;
  END IF;

  RETURN stored_hash = crypt(p_password, stored_hash);
END;
$$;

-- ─── 3. Fix always-true RLS policies ───────────────────────────────────────

-- Drop and replace orders INSERT policy
DROP POLICY IF EXISTS "Anyone can place an order" ON public.orders;

CREATE POLICY "Guests can insert valid orders"
  ON public.orders
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    total_amount > 0
    AND payment_method = 'COD'
    AND full_name <> ''
    AND mobile <> ''
    AND email <> ''
    AND address <> ''
    AND city <> ''
    AND state <> ''
    AND pincode <> ''
  );

-- Drop and replace order_items INSERT policy
DROP POLICY IF EXISTS "Order items can be inserted by anyone" ON public.order_items;

CREATE POLICY "Guests can insert valid order items"
  ON public.order_items
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (
    quantity > 0
    AND unit_price > 0
    AND product_name <> ''
  );
