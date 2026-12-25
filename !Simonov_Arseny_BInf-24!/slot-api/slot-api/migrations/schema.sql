-- 1. Таблица организаций
CREATE TABLE organizations (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    city VARCHAR(255) NOT NULL,
    address TEXT NOT NULL,
    timezone VARCHAR(64) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE organizations IS 'Справочник организаций (салонов, барбершопов, автосервисов и т.д.)';
COMMENT ON COLUMN organizations.id IS 'Уникальный идентификатор организации';
COMMENT ON COLUMN organizations.name IS 'Название организации';
COMMENT ON COLUMN organizations.city IS 'Город, в котором находится организация';
COMMENT ON COLUMN organizations.address IS 'Полный адрес организации';
COMMENT ON COLUMN organizations.timezone IS 'Часовой пояс (IANA, например: Europe/Moscow)';
COMMENT ON COLUMN organizations.created_at IS 'Дата и время создания записи';
COMMENT ON COLUMN organizations.updated_at IS 'Дата и время последнего обновления записи';


-- 2. Таблица услуг
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    org_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    duration_min INT NOT NULL,
    price INT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE services IS 'Справочник услуг, предоставляемых организациями';
COMMENT ON COLUMN services.id IS 'Уникальный идентификатор услуги';
COMMENT ON COLUMN services.org_id IS 'Ссылка на организацию (внешний ключ)';
COMMENT ON COLUMN services.name IS 'Название услуги';
COMMENT ON COLUMN services.duration_min IS 'Длительность услуги в минутах';
COMMENT ON COLUMN services.price IS 'Стоимость услуги (в рублях)';
COMMENT ON COLUMN services.created_at IS 'Дата и время создания записи';
COMMENT ON COLUMN services.updated_at IS 'Дата и время последнего обновления записи';


-- 3. Таблица мастеров
CREATE TABLE masters (
    id SERIAL PRIMARY KEY,
    org_id INT NOT NULL REFERENCES organizations(id) ON DELETE CASCADE,
    name VARCHAR(255) NOT NULL,
    specialization VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

COMMENT ON TABLE masters IS 'Справочник мастеров (сотрудников), работающих в организациях';
COMMENT ON COLUMN masters.id IS 'Уникальный идентификатор мастера';
COMMENT ON COLUMN masters.org_id IS 'Ссылка на организацию (внешний ключ)';
COMMENT ON COLUMN masters.name IS 'Имя мастера';
COMMENT ON COLUMN masters.specialization IS 'Специализация мастера (например: Барбер, Колорист)';
COMMENT ON COLUMN masters.created_at IS 'Дата и время создания записи';
COMMENT ON COLUMN masters.updated_at IS 'Дата и время последнего обновления записи';


-- 4. Связующая таблица (Мастера <-> Услуги)
CREATE TABLE master_services (
    master_id INT NOT NULL REFERENCES masters(id) ON DELETE CASCADE,
    service_id INT NOT NULL REFERENCES services(id) ON DELETE CASCADE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    PRIMARY KEY (master_id, service_id)
);

COMMENT ON TABLE master_services IS 'Связь многие-ко-многим: какие услуги оказывает конкретный мастер';
COMMENT ON COLUMN master_services.master_id IS 'Ссылка на мастера (внешний ключ)';
COMMENT ON COLUMN master_services.service_id IS 'Ссылка на услугу (внешний ключ)';
COMMENT ON COLUMN master_services.created_at IS 'Дата и время создания записи';
COMMENT ON COLUMN master_services.updated_at IS 'Дата и время последнего обновления записи';