# Mini Shop Cart

A simple e-commerce shopping cart web page made with HTML, CSS and JavaScript. It shows a small product catalog where you can add items to a cart, remove them and see the total price.

The project uses the different browser storage options:

- **localStorage** - saves the cart so it is still there after you close the browser
- **sessionStorage** - remembers the font you picked for the current session only
- **Cookies** - stores your name so the page can say "Welcome back", plus your currency and shipping preferences
- **Cache** - a service worker (`sw.js`) caches the product images and CSS so the page loads faster next time

## How to use

1. Clone the repo
2. Open the folder in VS Code and run `index.html` with the Live Server extension (cookies and the service worker dont work if you just double click the file)
3. Add some products to the cart, enter your name and pick your preferences, then refresh the page to see them saved

## Credits

Product photos are from [Unsplash](https://unsplash.com).
