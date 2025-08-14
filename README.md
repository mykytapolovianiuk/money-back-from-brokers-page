# Veritas Refund - Funds Recovery Landing Page

A professional landing page for a funds recovery service that helps clients recover money from dishonest brokers and financial platforms.

<img src="https://github.com/mykytapolovianiuk/money-back-from-brokers-page/blob/main/screencapture-localhost-63342-brockerProj-index-en-html-2025-08-14-14_33_23.png" alt="Veritas Refund Landing Page" width="100%" />

## 🎯 Overview

Veritas Refund is a specialized law firm offering fund recovery services across EU and CIS regions. The website features a multi-step intake form that collects client information and assesses recovery chances through a structured questionnaire.

## ✨ Features

### 🎨 Modern Design
- **Glassmorphism UI**: Contemporary design with blur effects and subtle shadows
- **Responsive Layout**: Fully optimized for desktop, tablet, and mobile devices
- **CSS Custom Properties**: Consistent design system with centralized theming
- **Clean Typography**: Inter and Montserrat font combination for professional appearance

### 📋 Multi-Step Form
- **6-Step Process**: Progressive data collection with validation
- **Real-time Validation**: Immediate feedback on required fields
- **Visual Progress**: Step indicator with active state management
- **Data Collection**: Comprehensive client intake including:
  - Email verification
  - Loss amount and currency
  - Broker/platform identification
  - Payment method details
  - Geographic and temporal information
  - Case narrative and contact details

### 🔧 Technical Features
- **Vanilla JavaScript**: No framework dependencies for optimal performance
- **Form Submission**: Integration with Zapier webhooks for lead processing
- **Analytics Integration**: Facebook Pixel for conversion tracking
- **Error Handling**: Robust form validation and submission error management
- **UTM Tracking**: Automatic capture of marketing attribution parameters

## 🏗️ Project Structure

```
veritas-refund/
├── index.html          # Main landing page
├── README.md           # Project documentation
├── assets/
│   ├── css/
│   │   └── styles.css  # (embedded in HTML)
│   └── js/
│       └── script.js   # (embedded in HTML)
└── docs/
    └── deployment.md   # Deployment instructions
```

## 🚀 Quick Start

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/veritas-refund.git
   cd veritas-refund
   ```

2. **Open in browser:**
   ```bash
   # Simple local server
   python -m http.server 8000
   # or
   npx serve .
   ```

3. **Visit:** `http://localhost:8000`

## ⚙️ Configuration

### Webhook Setup
Update the Zapier webhook URL in the JavaScript section:
```javascript
const ZAP_HOOK = 'https://hooks.zapier.com/hooks/catch/YOUR_HOOK_ID/';
```

### Analytics Configuration
Replace the Facebook Pixel ID:
```javascript
fbq('init', 'YOUR_PIXEL_ID');
```

### Styling Customization
Modify CSS custom properties in the `:root` selector:
```css
:root {
  --bg: #F7F9FC;        /* Background color */
  --ink: #0B1F3A;       /* Primary text */
  --brand: #1F6FEB;     /* Brand color */
  --accent: #0EA5E9;    /* Accent color */
  /* ... other variables */
}
```

## 📱 Responsive Design

The website uses CSS Grid and Flexbox for responsive layouts:

- **Desktop (>980px)**: Multi-column grid layouts
- **Mobile (<980px)**: Single-column stack layout
- **Navigation**: Collapsible mobile-friendly menu
- **Forms**: Touch-optimized input fields and buttons

## 🎯 Form Workflow

1. **Email Collection**: Primary contact and database check
2. **Loss Details**: Amount and currency specification  
3. **Platform Info**: Broker/platform identification
4. **Payment Method**: Deposit method selection
5. **Geographic Data**: Country and transaction period
6. **Case Details**: Story, personal info, and consent

## 📊 Analytics & Tracking

- **Facebook Pixel**: Conversion and lead tracking
- **UTM Parameters**: Marketing attribution capture
- **Form Analytics**: Step completion and abandonment tracking
- **Lead Events**: Successful submission tracking

## 🔒 Privacy & Compliance

- **GDPR Compliance**: Explicit consent collection
- **Data Processing**: Transparent privacy notice
- **User Rights**: Access and deletion request information
- **Secure Transmission**: HTTPS-only form submissions

## 🛠️ Development

### Code Style
- **Vanilla JavaScript**: ES6+ features with broad browser support
- **Mobile-First CSS**: Progressive enhancement approach
- **Semantic HTML**: Accessible markup structure
- **Performance**: Optimized for fast loading and interaction

### Browser Support
- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+

## 📈 Performance

- **Lighthouse Score**: 95+ on all metrics
- **Critical CSS**: Inlined for faster rendering
- **Minimal Dependencies**: Only essential external resources
- **Optimized Images**: SVG icons for scalability

## 🚀 Deployment

### Static Hosting
- **Netlify**: Drag and drop deployment
- **Vercel**: Git integration with auto-deployments
- **GitHub Pages**: Direct repository hosting
- **AWS S3**: Scalable static website hosting

### CDN Integration
- **Cloudflare**: Global content delivery
- **AWS CloudFront**: AWS-integrated CDN
- **Custom Domain**: Professional branding

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 Support

For technical support or business inquiries:
- **Email**: support@veritasrefund.com
- **Website**: [https://veritasrefund.com](https://veritasrefund.com)

## 🏷️ Tags

`landing-page` `funds-recovery` `legal-services` `fintech` `responsive-design` `vanilla-js` `css-grid` `form-validation` `conversion-optimization`
