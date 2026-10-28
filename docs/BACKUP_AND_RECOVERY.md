# Backup and Disaster Recovery Procedures

## 1. Objectives & Targets
- **Recovery Point Objective (RPO)**: < 1 hour for transactional marketplace data.
- **Recovery Time Objective (RTO)**: < 30 minutes to restore service availability.

---

## 2. Backup Strategy

### A. Automated Daily Snapshots
Production PostgreSQL databases should execute automated daily logical dumps and WAL (Write-Ahead Logging) archiving for Point-In-Time Recovery.

### B. Manual Backup Script (`pg_dump`)
Run a compressed logical backup:
```bash
pg_dump -U praman_user -h localhost -d bookloop_db -Fc -f "bookloop_backup_$(date +%Y%m%d_%H%M%S).dump"
```

---

## 3. Restoration Procedure

1. **Verify Target Database Isolation**:
   ```bash
   # Create a clean restoration database
   createdb -U praman_user -h localhost bookloop_db_restored
   ```

2. **Execute Restore**:
   ```bash
   pg_restore -U praman_user -h localhost -d bookloop_db_restored -v "bookloop_backup_YYYYMMDD_HHMMSS.dump"
   ```

3. **Run Prisma Migration Verification**:
   ```bash
   npx prisma db push
   ```

4. **Verify Table Counts & Integrity**:
   Verify counts on `User`, `Listing`, `Rental`, `Order`, and `BarterRequest`.
