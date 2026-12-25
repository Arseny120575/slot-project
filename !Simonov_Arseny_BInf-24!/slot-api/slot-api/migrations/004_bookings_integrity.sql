BEGIN;

CREATE UNIQUE INDEX uq_bookings_confirmed_slot
ON bookings(slot_id)
WHERE status = 'CONFIRMED';

COMMIT;