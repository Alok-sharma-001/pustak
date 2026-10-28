# Production Deployment Guide

## 1. Prerequisites & Target Environment
- **Runtime**: Node.js 18.17+ or 20.x LTS / 22.x
- **Database**: PostgreSQL 16 with standard connection string
- **Host**: Vercel, AWS ECS / EC2, Railway, Render, or a Linux VPS

---

## 2. Environment Configuration
Create production environment variables in your deployment target:
```env
DATABASE_URL="postgresql://user:password@host:5432/bookloop_db?sslmode=require"
JWT_SECRET="secure_random_string_at_least_32_characters_long"
NEXTAUTH_SECRET="secure_random_string_at_least_32_characters_long"
NEXT_PUBLIC_APP_URL="https://bookloop.in"

RAZORPAY_KEY_ID="rzp_live_your_account_id"
RAZORPAY_KEY_SECRET="your_razorpay_live_secret"
RAZORPAY_WEBHOOK_SECRET="your_razorpay_webhook_secret"
ENABLE_PAYMENT_SIMULATOR="false"

STORAGE_PROVIDER="s3"
AWS_REGION="ap-south-1"
AWS_ACCESS_KEY_ID="your_aws_key"
AWS_SECRET_ACCESS_KEY="your_aws_secret"
AWS_S3_BUCKET_NAME="bookloop-storage"

EMAIL_PROVIDER="smtp"
SMTP_HOST="smtp.sendgrid.net"
SMTP_PORT="587"
SMTP_USER="apikey"
SMTP_PASS="your_api_key"
SMTP_FROM="notifications@bookloop.in"

ENABLE_DIGITAL_RESOURCES="false"
```

---

## 3. Database Migration Deployment
Run Prisma migrations to sync the schema against your production PostgreSQL instance:
```bash
# Push schema or run migration deploy
npx prisma generate
npx prisma db push --accept-data-loss=false
```

---

## 4. Build & Process Management

### Build Production Assets
```bash
npm install --production=false
npm run build
```

### Process Management with PM2
```bash
npm install -g pm2
pm2 start npm --name "bookloop" -- start
pm2 save
pm2 startup
```

---

## 5. Health Checks & Verification
- **Liveness Endpoint**: `GET /api/auth/me` returns HTTP 200.
- **Marketplace Query**: `GET /api/books?limit=1` returns HTTP 200 with JSON payload.
- **Rollback Plan**:
  - Keep previous build directory tagged.
  - If post-deployment checks fail, revert PM2 process to prior release and re-run database schema check.
