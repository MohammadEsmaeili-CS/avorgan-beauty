# Avorgan Beauty — فروشگاه آنلاین

سایت داینامیک فروش محصولات آرایشی و سیستم دیپ پودر **آوُرگان بیوتی**.

## تکنولوژی‌ها

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS v4** — تم لوکس تیره + طلایی (`#0F0D0C` / `#D4AF7A`)
- **Prisma** + **PostgreSQL**
- سبد خرید با React Context + localStorage
- RTL کامل + فونت Vazirmatn

## راه‌اندازی روی سرور Ubuntu

### ۱. پیش‌نیازها

```bash
# Node.js 20+
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# Docker
sudo apt install -y docker.io docker-compose-v2
sudo systemctl enable --now docker
sudo usermod -aG docker $USER
# سپس logout/login کنید
```

### ۲. کلون و نصب

```bash
git clone https://github.com/MohammadEsmaeili-CS/avorgan-beauty.git
cd avorgan-beauty
cp .env.example .env
# فایل .env را در صورت نیاز ویرایش کنید

npm install
```

### ۳. دیتابیس

```bash
# بالا آوردن Postgres
docker compose up -d

# ساخت جداول
npm run db:push

# پر کردن داده‌های نمونه
npm run db:seed
```

### ۴. اجرا

```bash
# توسعه
npm run dev

# پروداکشن
npm run build
npm start
```

سایت روی `http://localhost:3000` در دسترس است.

## ساختار فعلی

| بخش | وضعیت |
|-----|--------|
| صفحه اصلی + هیرو لوکس | ✅ |
| لیست محصولات + فیلتر دسته‌بندی | ✅ |
| صفحه تکی محصول | ✅ |
| سبد خرید (Drawer + localStorage) | ✅ |
| افزودن به سبد از کارت و صفحه محصول | ✅ |
| Prisma Schema کامل | ✅ |
| Seed محصولات نمونه | ✅ |
| پنل ادمین | ⏳ بعدی |
| احراز هویت | ⏳ بعدی |
| درگاه پرداخت SEP | ⏳ بعدی |
| چک‌اوت و ثبت سفارش | ⏳ بعدی |

## تم رنگی

- پس‌زمینه: `#0F0D0C`
- سطح: `#1A1715`
- طلایی: `#D4AF7A`
- متن: `#F5F0EB`
- muted: `#8A8279`

## دستورات مفید

```bash
npm run db:studio   # مشاهده دیتابیس در مرورگر
npm run db:seed     # دوباره seed کردن
docker compose logs -f db
```
