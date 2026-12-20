# Avorgan Beauty

فروشگاه آنلاین محصولات آرایشی و سیستم دیپ پودر  
**برند:** Avorgan Beauty

---

## تکنولوژی‌ها

- **Next.js 15** (App Router)
- **Prisma** + PostgreSQL
- **Tailwind CSS** (تم لوکس مشکی + طلایی)
- **NextAuth** برای احراز هویت
- **درگاه پرداخت سپ (سامان کیش)**
- Docker برای دیتابیس

---

## راه‌اندازی روی سرور Ubuntu 24.04

### ۱. پیش‌نیازها

```bash
# آپدیت سیستم
sudo apt update && sudo apt upgrade -y

# نصب Node.js 20
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt install -y nodejs

# نصب Docker و Docker Compose
sudo apt install -y docker.io docker-compose-v2
sudo usermod -aG docker $USER
# بعد از این دستور یکبار لاگ‌اوت و لاگ‌این کنید

# نصب Git
sudo apt install -y git
```

### ۲. کلون کردن پروژه

```bash
cd /var/www   # یا هر مسیری که دوست دارید
git clone https://github.com/MohammadEsmaeili-CS/avorgan-beauty.git
cd avorgan-beauty
```

### ۳. تنظیمات محیطی

```bash
cp .env.example .env
nano .env
```

مقادیر مهم را تغییر دهید:
- رمز دیتابیس
- `NEXTAUTH_SECRET` (یک رشته تصادفی بلند)
- اطلاعات درگاه سپ (بعداً)

### ۴. راه‌اندازی دیتابیس

```bash
docker compose up -d
```

### ۵. نصب پکیج‌ها و آماده‌سازی دیتابیس

```bash
npm install
npx prisma generate
npx prisma db push
```

### ۶. اجرای پروژه (حالت توسعه)

```bash
npm run dev
```

سایت روی `http://IP-سرور:3000` در دسترس است.

---

## ساختار پروژه (در حال ساخت)

- [x] اسکلت اولیه + Prisma Schema
- [ ] ظاهر لوکس صفحه اصلی
- [ ] سیستم محصولات داینامیک
- [ ] سبد خرید
- [ ] ثبت‌نام / ورود
- [ ] پنل ادمین ساده فارسی
- [ ] سیستم سفارش + موجودی
- [ ] اتصال درگاه سپ

---

## رنگ‌های برند

| نام | کد |
|------|-----|
| Background | `#0F0D0C` |
| Gold Accent | `#D4AF7A` |
| Cream | `#F5EDE0` |
| Text Primary | `#F8F5F0` |

---

ساخته شده با ❤️ برای Avorgan Beauty
