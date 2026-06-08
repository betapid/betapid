-- ============================================================
-- Seed: Sample products for BetaPID
-- Run AFTER 001_initial_schema.sql
-- ============================================================

-- NOTE: Admin users must be created via Supabase Auth dashboard or API.
-- Then update their role manually:
--   UPDATE public.profiles SET role = 'admin' WHERE email = 'your@email.com';

-- ─── Sample Products ──────────────────────────────────────────
INSERT INTO public.products (name, description, price, is_featured, is_best_seller)
VALUES
  (
    'Arduino Uno R3',
    'The classic microcontroller board for prototyping. ATmega328P, 14 digital I/O, 6 analog inputs.',
    750.00,
    true,
    true
  ),
  (
    'ESP32 Dev Board',
    'Dual-core 240MHz, built-in WiFi & Bluetooth. Perfect for IoT projects and MQTT integrations.',
    650.00,
    true,
    true
  ),
  (
    'PID Temperature Controller',
    'Industrial-grade PID controller with K-type thermocouple input. 12A relay output, SSR compatible.',
    2200.00,
    true,
    false
  ),
  (
    'Solid State Relay 25A',
    '25A DC control AC SSR. Zero-crossing trigger, LED indicator, screw terminal mount.',
    450.00,
    true,
    false
  ),
  (
    'Raspberry Pi 4 Model B (4GB)',
    'Quad-core Cortex-A72, 4GB RAM, dual 4K HDMI. Full Linux desktop for advanced IoT projects.',
    7500.00,
    false,
    true
  ),
  (
    'DHT22 Temperature & Humidity Sensor',
    'High-accuracy digital sensor. ±0.5°C temperature, ±2% RH humidity. 3.3V/5V compatible.',
    180.00,
    false,
    true
  ),
  (
    'HC-SR04 Ultrasonic Distance Sensor',
    '2cm–400cm range, 3mm accuracy. 5V supply. Works with Arduino, ESP32, Raspberry Pi.',
    95.00,
    true,
    false
  ),
  (
    'TRIAC Driver Module (BTA16)',
    'AC motor speed and dimmer control. MOC3063 optoisolated TRIAC gate driver. Screw terminals.',
    320.00,
    false,
    false
  );
