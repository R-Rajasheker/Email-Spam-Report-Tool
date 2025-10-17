# Email Spam Report Tool

A modern web application that tests email deliverability across multiple providers (Gmail, Outlook, Yahoo, iCloud, ProtonMail) and provides detailed reports on where emails land (Inbox, Spam, or Promotions).

##  Features ##

- **Test Code Generation**: Unique test codes to identify emails
- **Multi-Provider Testing**: Test across 5 major email providers
- **Real-time Monitoring**: Live tracking of email detection
- **Comprehensive Reports**: Detailed deliverability analysis
- **Shareable Reports**: Generate shareable links for test results
- **Modern UI**: Clean, professional interface with Tailwind CSS
- **Responsive Design**: Works seamlessly on desktop and mobile

## 🛠️ Tech Stack ##

- **Frontend**: React 18, Next.js 15, TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Material UI
- **State Management**: React Hooks
- **Build Tool**: Next.js with App Router

##  How It Works ##

1. **Generate Test Code**: The app generates a unique test code
2. **Send Test Email**: User sends an email with the test code to provided test inboxes
3. **Monitor Inboxes**: The system checks each test inbox for the email
4. **Analyze Results**: Detects which folder the email landed in (Inbox/Spam/Promotions)
5. **Generate Report**: Creates a comprehensive deliverability report

##  Getting Started ##

### Prerequisites  ###

- Node.js 18+ 
- npm or yarn

### Installation  ###

1. Clone the repository:
```bash
git clone <repository-url>
cd email-spam-reporter
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure ##

```
src/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Main page
├── components/
│   ├── TestCodeGenerator.tsx # Test code generation
│   ├── TestInboxes.tsx      # Test inboxes display
│   ├── EmailTest.tsx        # Email testing interface
│   └── TestResults.tsx      # Results display
└── lib/
    └── utils.ts             # Utility functions
```

##  Available Scripts ##

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

##  Features Overview ##

### Test Code Generation ###
- Unique, secure test codes
- Easy copy-to-clipboard functionality
- Clear instructions for usage

### Test Inboxes ###
- 5 major email providers
- One-click email copying
- Provider-specific icons and branding

### Email Testing ###
- Real-time status updates
- Progress tracking with timers
- Simulated API responses for demo

### Results & Reporting
- Deliverability score calculation
- Detailed folder analysis
- Shareable report links
- PDF export capability (planned)
- Actionable recommendations

##  Current Status

###  Completed Features
- Modern, responsive UI design
- Test code generation system
- Test inboxes display
- Email testing simulation
- Comprehensive results reporting
- Progress tracking and status updates
- Shareable report functionality

###  In Development
- Real email API integration (Gmail, Outlook, Yahoo)
- Database for storing test results
- PDF report generation
- Email notifications
- Test history tracking

###  Future Enhancements
- Open/click tracking
- Advanced analytics
- Bulk testing capabilities
- API rate limiting
- User authentication
- Team collaboration features

##  Security Considerations

- Test codes are generated using UUID for uniqueness
- No sensitive data is stored in browser
- All API calls will be server-side for security
- Environment variables for API credentials

##  Performance

- Optimized with Next.js 15 and App Router
- Responsive design with Tailwind CSS
- Efficient state management with React Hooks
- Lazy loading for better performance

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request



---

**Note**: This is a demonstration version. Real email API integration requires proper authentication and server-side implementation for security and reliability.

