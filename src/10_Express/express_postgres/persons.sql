-- Πίνακας για το express_postgres
CREATE TABLE IF NOT EXISTS persons (
  id    integer PRIMARY KEY,
  name  text,
  phone text,
  age   integer
);
INSERT INTO persons (id, name, phone, age) VALUES
  (1, 'nick', '11111', 20),
  (2, 'Peter', '22222', 21)
ON CONFLICT DO NOTHING;
