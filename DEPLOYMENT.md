# Production Deployment Guide

## Pre-Launch Checklist

### Security
- [ ] Change `JWT_SECRET` to a random 32+ character string
- [ ] Update database credentials to strong passwords
- [ ] Enable SSL/HTTPS on domain
- [ ] Configure CORS origins to only allowed domains
- [ ] Set up rate limiting on authentication endpoints
- [ ] Review and update security headers

### Performance
- [ ] Enable frontend production build
- [ ] Configure CDN for static assets (optional)
- [ ] Set up database connection pooling
- [ ] Enable caching headers on static files
- [ ] Run performance testing under load

### Operations
- [ ] Set up error monitoring (Sentry/Rollbar)
- [ ] Configure application logging
- [ ] Set up backup strategy for database
- [ ] Create runbooks for common issues
- [ ] Test database recovery procedures
- [ ] Set up uptime monitoring

### Testing
- [ ] Run full QA pass on critical paths
- [ ] Test registration → dashboard → operations flow
- [ ] Verify API endpoints in production environment
- [ ] Test authentication expiration and refresh
- [ ] Verify email/SMS delivery if configured

## Deployment Steps

### 1. Database Setup (Render PostgreSQL)

```sql
-- Connect to Render PostgreSQL
-- Run these commands:
\i db/schema.sql;
\i db/seed.sql;

-- Verify tables created
\dt
```

### 2. Backend Deployment (Render Web Service)

```
Create New Web Service:
- Name: coaching-saas-api
- GitHub Repo: your-repo
- Build Command: mvn clean install -DskipTests
- Start Command: java -jar target/coaching-saas-backend-1.0.0.jar
- Instance Type: Starter Plan

Environment Variables:
  SPRING_DATASOURCE_URL=postgresql://{host}:{port}/{database}
  SPRING_DATASOURCE_USERNAME={username}
  SPRING_DATASOURCE_PASSWORD={password}
  JWT_SECRET=<generate-random-32-char-string>
  JWT_EXPIRATION=86400000
  SPRING_JPA_HIBERNATE_DDL_AUTO=validate
```

### 3. Frontend Deployment (Vercel)

```
Vercel Dashboard:
- Import from GitHub
- Framework: Vite
- Build Command: npm install && npm run build
- Output Directory: dist
- Install Command: npm install

Environment Variables:
  VITE_API_BASE_URL=https://your-backend-domain.com/api

Deploy Preview & Production branches
```

### 4. Verify Deployment

```bash
# Test health endpoint
curl https://your-api-domain.com/api/health

# Test login
curl -X POST https://your-api-domain.com/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@demo.com","password":"admin123"}'

# Visit frontend
https://your-frontend-domain.com
```

## Post-Launch

### Day 1
- Monitor error logs
- Check database connections
- Verify SSL certificate
- Test from multiple devices/networks

### Week 1
- Monitor performance metrics
- Review user feedback
- Fix any critical issues
- Prepare support documentation

### Ongoing
- Daily log review
- Weekly backup verification
- Monthly security updates
- Performance optimization

## Troubleshooting

### 503 Service Unavailable
- Check Render service status
- Verify database connection
- Check environment variables
- Review application logs

### Database Connection Errors
```bash
# Test connection string
psql connection-string-here
```

### High Response Times
- Check database query performance
- Review slow query logs
- Check API timeout settings
- Consider adding caching

### Authentication Issues
- Verify JWT_SECRET consistency
- Check token expiration settings
- Verify CORS configuration

## Scaling

### For 100-500 Students
- Current setup sufficient
- Monitor database size
- Consider read replicas if reporting heavy

### For 1000+ Students
- Upgrade Render tier
- Add Redis caching layer
- Consider database read replicas
- Implement query optimization
- Add CDN for static assets

## Cost Optimization

### Current Estimate (Render)
- Web Service (Starter): $7/month
- PostgreSQL (Starter): $15/month
- Total: ~$22/month + traffic costs

### Scale-Up Estimate
- Web Service (Pro): $50/month
- PostgreSQL (Standard): $100/month
- Total: ~$150/month

## Monitoring Setup

### Application Monitoring
```
Sentry Setup:
1. Create account at sentry.io
2. Create new project (Spring Boot)
3. Add DSN to backend
4. Configure error alerts
```

### Uptime Monitoring
```
UptimeRobot:
- Monitor health endpoint
- Set 5-minute checks
- Email alerts on downtime
```

## Backup Strategy

```bash
# Daily automatic backups
pg_dump -U user -h host database > backup_$(date +%Y%m%d).sql

# Store in S3 or backup service
# Restore: psql < backup_YYYYMMDD.sql
```

## Rollback Plan

If issues occur:
1. Revert to previous Git commit
2. Render auto-redeploys on push
3. Database: Restore from backup if needed
4. Clear CDN cache if using Vercel

---

**Last Updated**: April 2026
**Next Review**: May 2026
