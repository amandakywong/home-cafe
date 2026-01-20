# Home Cafe QR Menu System

A React-based menu ordering system accessible via QR code. Customers can browse the menu, place orders, and track their order status. Orders are sent to Google Sheets via Google Apps Script for easy kitchen management.

## Features

- 🎨 Beautiful, responsive design optimized for mobile (QR code access)
- 📱 Multi-page flow: Welcome → Menu → Checkout → Order Status
- ✅ Menu selection with checkboxes and quantity management
- 📊 Orders automatically sent to Google Sheets
- 🔄 Real-time order status tracking with polling
- ✨ Smooth animations and transitions using Framer Motion
- 🚀 Deployed on GitHub Pages with automated builds

## Tech Stack

- **Frontend**: React + Vite
- **Routing**: React Router v6
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **State Management**: React Context API
- **Backend**: Google Apps Script (serverless)
- **Hosting**: GitHub Pages
- **CI/CD**: GitHub Actions

## Project Structure

```
HomeCafe/
├── .github/workflows/    # GitHub Actions for automated deployment
├── public/               # Static assets
├── src/
│   ├── components/       # Reusable UI components
│   ├── context/          # React Context for state management
│   ├── data/             # Menu data (easily editable)
│   ├── pages/            # Page components
│   ├── services/         # API service functions
│   └── App.jsx           # Main app with routing
└── README.md
```

## Setup Instructions

### 1. Clone and Install

```bash
# Clone the repository
git clone <your-repo-url>
cd HomeCafe

# Install dependencies
npm install
```

### 2. Configure Environment Variables

Create a `.env` file in the root directory:

```env
VITE_GOOGLE_SCRIPT_URL=your_google_script_url_here
```

You'll get this URL after setting up Google Apps Script (see step 4).

### 3. Set Up Google Sheets

1. Create a new Google Sheet
2. Name it "Home Cafe Orders" (or your preferred name)
3. Set up the following columns in the first row:
   - **A**: Timestamp
   - **B**: Order ID
   - **C**: Customer Name
   - **D**: Items
   - **E**: Quantities
   - **F**: Total
   - **G**: Status

### 4. Set Up Google Apps Script

1. In your Google Sheet, go to **Extensions** → **Apps Script**
2. Delete the default code and paste the following:

```javascript
function doPost(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const data = JSON.parse(e.postData.contents);
    
    // Generate unique Order ID
    const orderId = 'ORD-' + Date.now();
    const timestamp = new Date();
    
    // Format items and quantities
    const items = data.items.map(item => item.name).join(', ');
    const quantities = data.items.map(item => item.quantity).join(', ');
    
    // Write to spreadsheet
    sheet.appendRow([
      timestamp,
      orderId,
      data.customerName,
      items,
      quantities,
      data.total,
      'in-progress'
    ]);
    
    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      orderId: orderId
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function doGet(e) {
  try {
    const sheet = SpreadsheetApp.getActiveSpreadsheet().getActiveSheet();
    const orderId = e.parameter.orderId;
    
    if (!orderId) {
      return ContentService.createTextOutput(JSON.stringify({
        error: 'Order ID required'
      })).setMimeType(ContentService.MimeType.JSON);
    }
    
    // Find the order in the sheet
    const data = sheet.getDataRange().getValues();
    for (let i = 1; i < data.length; i++) {
      if (data[i][1] === orderId) {
        return ContentService.createTextOutput(JSON.stringify({
          orderId: orderId,
          status: data[i][6] || 'in-progress',
          customerName: data[i][2] || ''
        })).setMimeType(ContentService.MimeType.JSON);
      }
    }
    
    return ContentService.createTextOutput(JSON.stringify({
      error: 'Order not found'
    })).setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      error: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}
```

3. Save the script (Ctrl+S or Cmd+S)
4. Click **Deploy** → **New deployment**
5. Click the gear icon ⚙️ next to "Select type" and choose **Web app**
6. Configure:
   - **Description**: "Home Cafe Order API"
   - **Execute as**: Me
   - **Who has access**: Anyone
7. Click **Deploy**
8. Copy the **Web app URL** - this is your `VITE_GOOGLE_SCRIPT_URL`
9. Update your `.env` file with this URL

### 5. Update Menu Items

Edit `src/data/menuItems.js` to customize your menu:

```javascript
export const menuItems = [
  {
    id: "coffee-001",
    name: "Espresso",
    description: "Rich and bold Italian espresso",
    price: 3.50,
    category: "coffee",
    image: "https://your-image-url.com/image.jpg"
  },
  // Add more items...
];
```

### 6. Local Development

```bash
# Start development server
npm run dev

# The app will be available at http://localhost:5173
```

### 7. Build and Deploy to GitHub Pages

#### Configure GitHub Pages

1. Go to your repository on GitHub
2. Navigate to **Settings** → **Pages**
3. Under **Source**, select **GitHub Actions**

#### Update Base Path

If your repository name is different from "HomeCafe", update the base path in:
- `vite.config.js`: Change `base: '/YourRepoName/'`
- `src/App.jsx`: Change `basename="/YourRepoName"`

#### Deploy

1. Push your code to the `main` branch:
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. GitHub Actions will automatically build and deploy your site
3. Your site will be available at: `https://yourusername.github.io/HomeCafe/`

#### Environment Variables in GitHub

1. Go to your repository → **Settings** → **Secrets and variables** → **Actions**
2. Click **New repository secret**
3. Name: `VITE_GOOGLE_SCRIPT_URL`
4. Value: Your Google Apps Script URL
5. Click **Add secret**

## Usage

### For Customers

1. Scan the QR code to access the menu
2. Browse menu items and select desired items
3. Click "CHECKOUT" to review order
4. Enter your name and click "SEND TO KITCHEN"
5. View order status (In Progress → Done)

### For Kitchen Staff

1. Open the Google Sheet
2. New orders appear automatically with status "in-progress"
3. Update the "Status" column to "done" when order is ready
4. Customers will see the status update automatically

## Customization

### Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  cafe: {
    brown: '#8B4513',      // Primary brown
    cream: '#FFF8DC',      // Background cream
    'soft-green': '#90EE90', // Accent green
    'dark-brown': '#654321', // Dark brown
  },
}
```

### Fonts

Change fonts in `public/index.html` by updating the Google Fonts link.

### Animations

Modify animations in components using Framer Motion props.

## Troubleshooting

### Orders not submitting

- Check that `VITE_GOOGLE_SCRIPT_URL` is set correctly
- Verify Google Apps Script is deployed as a web app
- Check browser console for errors
- Ensure Google Apps Script has proper permissions

### Status not updating

- Verify the Google Sheet has the correct column structure
- Check that the Status column contains: "in-progress" or "done"
- Ensure the order ID matches between frontend and sheet

### Build fails on GitHub Pages

- Check that `vite.config.js` has the correct base path
- Verify `package.json` has the correct homepage URL
- Review GitHub Actions logs for specific errors

## Future Enhancements

- Admin dashboard for order management
- Real-time updates using WebSockets
- Order history per customer
- Payment integration
- Email/SMS notifications
- Multiple location support

## License

MIT License - feel free to use this project for your own cafe!

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
