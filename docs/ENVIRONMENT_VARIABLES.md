# Environment Variables Specification

This document lists all configuration variables used across BookLoop. **Never commit actual secret values to source control.**

| Variable Name | Purpose | Required / Optional | Target Environment | Third-Party Account Needed? |
| :--- | :--- | :---: | :---: | :---: |
| `DATABASE_URL` | PostgreSQL connection string | **Required** | Development, Staging, Production | PostgreSQL / Supabase / Neon / RDS |
| `JWT_SECRET` | Secret key used to sign and verify user JWT authentication tokens (min 32 chars) | **Required** | Development, Staging, Production | None (Cryptographic secret) |
| `NEXTAUTH_SECRET` | Session fallback secret | **Required** | Development, Staging, Production | None (Cryptographic secret) |
| `NEXT_PUBLIC_APP_URL` | Canonical public URL of the application | **Required** | Development, Staging, Production | None |
| `RAZORPAY_KEY_ID` | Razorpay API Key ID (Sandbox `rzp_test_...` or Live `rzp_live_...`) | **Required for Live Payments** | Development, Production | Razorpay India Merchant Account |
| `RAZORPAY_KEY_SECRET` | Razorpay API Key Secret | **Required for Live Payments** | Development, Production | Razorpay India Merchant Account |
| `RAZORPAY_WEBHOOK_SECRET` | Secret used to verify webhook HMAC SHA256 signatures | **Required for Webhooks** | Staging, Production | Razorpay Dashboard |
| `ENABLE_PAYMENT_SIMULATOR` | Enables offline development payment adapter (`true` / `false`) | Optional (Default `false` in prod) | Development, Automated Tests | None |
| `STORAGE_PROVIDER` | Object storage provider (`local` or `s3`) | Optional (Default `local`) | Development, Production | AWS S3 / Cloudflare R2 |
| `AWS_REGION` | AWS Region for S3 file storage (e.g. `ap-south-1` Mumbai) | Optional (Required if `s3`) | Staging, Production | AWS Account |
| `AWS_ACCESS_KEY_ID` | AWS IAM access key with S3 PutObject permission | Optional (Required if `s3`) | Staging, Production | AWS Account |
| `AWS_SECRET_ACCESS_KEY` | AWS IAM secret key | Optional (Required if `s3`) | Staging, Production | AWS Account |
| `AWS_S3_BUCKET_NAME` | Target S3 bucket name | Optional (Required if `s3`) | Staging, Production | AWS Account |
| `EMAIL_PROVIDER` | Email provider (`outbox` for dev DB logging, `smtp` for live email) | Optional (Default `outbox`) | Development, Production | SendGrid / Resend / Amazon SES |
| `SMTP_HOST` | SMTP server host | Optional (Required if `smtp`) | Production | SMTP Email Provider |
| `SMTP_PORT` | SMTP server port (`587` or `465`) | Optional (Required if `smtp`) | Production | SMTP Email Provider |
| `SMTP_USER` | SMTP username | Optional (Required if `smtp`) | Production | SMTP Email Provider |
| `SMTP_PASS` | SMTP password | Optional (Required if `smtp`) | Production | SMTP Email Provider |
| `SMTP_FROM` | Sender email address (`noreply@bookloop.in`) | Optional (Required if `smtp`) | Production | Verified Domain |
| `ENABLE_DIGITAL_RESOURCES` | Feature toggle for digital file sharing (`true` / `false`, default: `false`) | Optional | Development, Production | None |
