# Avorgan Beauty — فروشگاه آنلاین

سایت داینامیک فروش محصولات آرایشی و سیستم دیپ پودر **آوُرگان بیوتی**.

## تکنولوژی‌ها

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** — تم لوکس تیره + طلایی
- **Prisma** + **PostgreSQL**
- سبد خرید + چک‌اوت + ثبت سفارش + کاهش موجودی
- پنل ادمین ساده (CRUD محصولات + لیست سفارش‌ها)
- RTL کامل + فونت Vazirmatn

## راه‌اندازی روی سرور Ubuntu

### ۱. پیش‌نیازها

```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs docker.io docker-compose-v2
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
# logout/login
```

### ۲. کلون و نصب

```bash
git clone https://github.com/MohammadEsmaeili-CS/avorgan-beauty.git
cd avorgan-beauty
cp .env.example .env
nano .env   # رمز دیتابیس و ADMIN_PASSWORD را عوض کنید

npm install
```

### ۳. دیتابیس

```bash
docker compose up -d
npm run db:push
npm run db:seed
```

### ۴. اجرا

```bash
npm run dev          # توسعه — http://localhost:3000
# یا پروداکشن:
npm run build && npm start
```

## آدرس‌های مهم

| مسیر | توضیح |
|------|--------|
| `/` | صفحه اصلی |
| `/products` | لیست محصولات |
| `/checkout` | تسویه حساب و ثبت سفارش |
| `/admin` | ورود پنل مدیریت |
| `/admin/products` | مدیریت محصولات (افزودن/ویرایش/حذف) |
| `/admin/orders` | لیست سفارش‌ها |

رمز پیش‌فرض ادمین: `avorgan123` (در `.env` با `ADMIN_PASSWORD` عوض کنید)

## امکانات فعلی

- [x] صفحه اصلی و محصولات داینامیک
- [x] سبد خرید (localStorage)
- [x] چک‌اوت و ثبت سفارش
- [x] کاهش خودکار موجودی هنگام ثبت سفارش
- [x] پنل ادمین ساده برای CRUD محصولات
- [x] مشاهده سفارش‌ها در پنل
- [ ] درگاه پرداخت SEP
- [ ] ثبت‌نام/ورود مشتری
- [ ] تغییر وضعیت سفارش از پنل

## تم رنگی

- پس‌زمینه: `#0F0D0C` | طلایی: `#D4AF7A` | متن: `#F5F0EB`
