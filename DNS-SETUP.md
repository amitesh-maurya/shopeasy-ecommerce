# DNS Configuration for store.amiteshmaurya.com

## 📋 DNS Records Setup

When deploying to **store.amiteshmaurya.com**, configure these DNS records in your domain provider's control panel:

### **For Vercel Hosting:**

```
Type: CNAME
Name: store
Value: cname.vercel-dns.com
TTL: 3600 (or Auto)
```

### **Alternative CNAME (if above doesn't work):**

```
Type: CNAME  
Name: store
Value: 76.76.19.61
TTL: 3600
```

### **A Record (Alternative):**

```
Type: A
Name: store  
Value: 76.76.19.61
TTL: 3600
```

## 🔧 **Hosting Platform Configurations**

### **Vercel Setup:**
1. Add custom domain in Vercel dashboard
2. Domain: `store.amiteshmaurya.com`
3. Vercel will provide the CNAME value
4. Update DNS records with your provider

### **Netlify Setup:**
1. Add custom domain in Netlify dashboard
2. Domain: `store.amiteshmaurya.com`
3. Configure DNS with Netlify's nameservers

### **Cloudflare (if using):**
1. Add CNAME record pointing to your hosting provider
2. Enable SSL/TLS encryption
3. Set SSL mode to "Full (strict)"

## ✅ **Verification Steps:**

1. **DNS Propagation Check:**
   ```bash
   nslookup store.amiteshmaurya.com
   ```

2. **Online Tools:**
   - [whatsmydns.net](https://whatsmydns.net)
   - [dnschecker.org](https://dnschecker.org)

3. **SSL Certificate:**
   - Should auto-generate within 24 hours
   - Force HTTPS in hosting platform settings

## ⏱️ **Timing:**
- DNS propagation: 24-48 hours
- SSL certificate: 0-24 hours  
- Full setup: Usually within 1 hour

## 🚨 **Common Issues:**

1. **DNS not propagating:**
   - Wait 24-48 hours
   - Clear DNS cache
   - Try different DNS servers

2. **SSL certificate errors:**
   - Ensure DNS is properly configured
   - Check hosting platform SSL settings
   - May need to regenerate certificate

3. **Domain not connecting:**
   - Verify CNAME value is correct
   - Check for conflicting A records
   - Contact hosting support

## 📞 **Support:**

If you encounter issues:
1. Check hosting platform documentation
2. Contact domain provider support
3. Use hosting platform's support chat
4. DNS propagation can take up to 48 hours

**Ready to go live with store.amiteshmaurya.com! 🚀**