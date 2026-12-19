# FitSphere

FitSphere is a full-stack MERN fitness and wellness platform for showcasing gym services, managing products and categories, publishing website content, accepting customer enquiries, and processing customer orders.

The project includes a responsive React storefront and a protected admin dashboard backed by an Express and MongoDB API.

## Features

### Customer experience

- Browse fitness products by category
- View product details and availability
- Register and log in to a customer account
- Manage profile information
- Add products to the checkout flow and place orders
- View order history
- Explore gym services, gallery, blog, and contact pages
- Submit enquiries

### Admin dashboard

- Secure admin login
- Product and category management
- Image uploads through Multer
- Gallery and website-content management
- Enquiry management
- Order listing and status updates
- Centralized API-driven administration

## Tech stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite, React Router 7, Axios |
| Backend | Node.js, Express 5 |
| Database | MongoDB, Mongoose |
| Authentication | JSON Web Tokens, bcryptjs |
| File uploads | Multer |
| Styling | CSS |

## Project structure

```text
FitSphere/
├── client/                 # React/Vite customer and admin frontend
│   ├── public/
│   └── src/
│       ├── components/
│       ├── pages/
│       │   ├── public/
│       │   └── admin/
│       ├── routes/
│       ├── services/
│       ├── styles/
│       └── utils/
└── server/                 # Express/MongoDB REST API
    ├── config/
    ├── middlewares/
    ├── modules/
    ├── postman/
    ├── scripts/
    └── uploads/
```

## Prerequisites

- Node.js 18 or later
- npm
- MongoDB running locally or a MongoDB Atlas connection string

## Getting started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd FitSphere
```

### 2. Configure the server

```bash
cd server
npm install
cp .env.example .env
```

Update `server/.env` with your own values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/fitsphere
JWT_SECRET=replace-with-a-long-random-admin-secret
CUSTOMER_JWT_SECRET=replace-with-a-long-random-customer-secret

ADMIN_NAME=FitSphere Admin
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=change-this-password
```

> Use different, strong values for `JWT_SECRET` and `CUSTOMER_JWT_SECRET`.

### 3. Create the first admin account

Run this once after MongoDB is available and the admin variables are configured:

```bash
node scripts/createAdmin.js
```

### 4. Start the API

```bash
npm run dev
```

The API will be available at `http://localhost:5000`. Its health route is `http://localhost:5000/`.

### 5. Start the frontend

Open a second terminal:

```bash
cd client
npm install
npm run dev
```

Vite will print the local frontend URL, usually `http://localhost:5173`.

## Environment configuration

| Variable | Required | Purpose |
| --- | --- | --- |
| `PORT` | No | API port. Defaults to `5000` |
| `MONGO_URI` | Yes | MongoDB connection string |
| `JWT_SECRET` | Yes | Signs admin authentication tokens |
| `CUSTOMER_JWT_SECRET` | Yes | Signs customer authentication tokens |
| `ADMIN_NAME` | For setup only | Name for the initial admin |
| `ADMIN_EMAIL` | For setup only | Email for the initial admin |
| `ADMIN_PASSWORD` | For setup only | Password for the initial admin |

## Available scripts

### Frontend

Run these from `client/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

### Backend

Run these from `server/`:

| Command | Description |
| --- | --- |
| `npm run dev` | Start the API with Nodemon |
| `npm start` | Start the API with Node.js |
| `node scripts/createAdmin.js` | Create or initialize the configured admin account |

## API overview

The REST API is grouped under the following route prefixes:

| Route prefix | Purpose |
| --- | --- |
| `/api/auth` | Admin authentication |
| `/api/admins` | Admin account operations |
| `/api/products` | Public product browsing and admin product management |
| `/api/categories` | Public active categories and admin category management |
| `/api/orders` | Customer checkout/history and admin order management |
| `/api/customers` | Customer registration, login, and profile |
| `/api/enquiries` | Customer enquiries and admin enquiry management |
| `/api/gallery` | Gallery content |
| `/api/website-content` | Website content management |
| `/uploads` | Uploaded image files |

The `server/postman/` directory contains Postman collections and environment resources for API testing.

## Access routes

| Route | Access |
| --- | --- |
| `/` | Public home page |
| `/products` | Public product catalogue |
| `/gallery` | Public gallery |
| `/contact` | Public enquiry form |
| `/login` | Customer login |
| `/register` | Customer registration |
| `/my-profile` | Authenticated customers |
| `/my-orders` | Authenticated customers |
| `/checkout` | Authenticated customers |
| `/fitsphere-admin` | Admin login |
| `/admin/dashboard` | Authenticated administrators |

## Development notes

- The frontend currently uses `http://localhost:5000` as the API and uploaded-image base URL.
- Authentication tokens are stored in `sessionStorage` and attached to API requests through Axios interceptors.
- Uploaded files are served from the Express `/uploads` path.
- MongoDB must be running before the server is started.

## Production checklist

Before deploying:

- Replace local MongoDB and API URLs with production values
- Use strong and unique JWT secrets
- Configure environment variables through the hosting provider
- Disable or restrict CORS origins appropriately
- Configure persistent storage for uploaded images
- Use HTTPS
- Change the initial admin password
- Enable centralized logging and monitoring

## License

Add a license that matches how you intend others to use, modify, or distribute this project.
