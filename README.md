# MedusaJS Ecommerce Store

A modern ecommerce solution built with MedusaJS v2, featuring a complete development environment with PostgreSQL, Redis, and dev container support.

## 🚀 Features

- **MedusaJS v2** - Latest version with improved architecture
- **PostgreSQL** - Robust database solution
- **Redis** - Caching and session management
- **Dev Container** - Consistent development environment
- **Monorepo Structure** - Organized codebase for scalability
- **TypeScript** - Type-safe development
- **Seed Script** - Automated sample data generation

## 🛠️ Tech Stack

- **Backend**: MedusaJS v2, Node.js, TypeScript
- **Database**: PostgreSQL 17
- **Cache**: Redis 7
- **Package Manager**: PNPM
- **Containerization**: Docker & Dev Containers

## 📁 Project Structure

```
├── .devcontainer/          # Dev container configuration
│   ├── devcontainer.json   # VS Code dev container settings
│   └── docker-compose.yml  # Multi-service setup
├── my-medusa-store/        # MedusaJS application
│   ├── src/                # Source code
│   │   ├── admin/          # Admin dashboard customizations
│   │   ├── api/            # Custom API routes
│   │   ├── jobs/           # Scheduled jobs
│   │   ├── modules/        # Custom modules
│   │   ├── scripts/        # Custom scripts (including seed)
│   │   ├── subscribers/    # Event subscribers
│   │   └── workflows/      # Custom workflows
│   ├── .env                # Environment variables
│   └── package.json        # Dependencies and scripts
└── README.md               # This file
```

## 🚀 Getting Started

### Prerequisites

- Docker & Docker Compose
- VS Code with Dev Containers extension
- Git

### Development Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/mkashifaslam/medusajs-ecommerce-store.git
   cd medusajs-ecommerce-store
   ```

2. **Open in Dev Container**
   - Open the project in VS Code
   - When prompted, click "Reopen in Container"
   - Or use Command Palette: `Dev Containers: Reopen in Container`

3. **Install dependencies**
   ```bash
   cd my-medusa-store
   pnpm install
   ```

4. **Run database migrations**
   ```bash
   pnpm run migrate
   ```

5. **Seed the database**
   ```bash
   pnpm run seed
   ```

6. **Start the development server**
   ```bash
   pnpm run dev
   ```

## 🌐 Access Points

Once running, you can access:

- **Medusa Backend API**: http://localhost:9000
- **Admin Dashboard**: http://localhost:9000/app
- **PostgreSQL**: localhost:5432
- **Redis**: localhost:6379

## 🔧 Available Scripts

In the `my-medusa-store` directory:

- `pnpm run dev` - Start development server
- `pnpm run build` - Build the application
- `pnpm run start` - Start production server
- `pnpm run migrate` - Run database migrations
- `pnpm run seed` - Seed database with sample data
- `pnpm test:integration:http` - Run HTTP integration tests
- `pnpm test:unit` - Run unit tests

## ⚙️ Environment Variables

Key environment variables in `my-medusa-store/.env`:

```env
DATABASE_URL=postgres://medusa_user:medusa_pass@localhost:5432/medusa_db
REDIS_URL=redis://localhost:6379
JWT_SECRET=supersecret
COOKIE_SECRET=supersecret
STORE_CORS=http://localhost:8000,https://docs.medusajs.com
ADMIN_CORS=http://localhost:5173,http://localhost:9000,https://docs.medusajs.com
```

## 🗄️ Database

The project uses PostgreSQL with the following configuration:
- **Host**: localhost
- **Port**: 5432
- **Database**: medusa_db
- **Username**: medusa_user
- **Password**: medusa_pass

## 📊 Seed Data

The seed script creates:
- Default region (USD currency)
- Default sales channel
- Default store configuration
- Sample product for testing

Run `pnpm run seed` to populate your database with sample data.

## 🧪 Testing

The project includes:
- Integration tests for HTTP endpoints
- Unit tests for modules
- Testing utilities from MedusaJS

## 📚 Documentation

- [MedusaJS Documentation](https://docs.medusajs.com/)
- [MedusaJS v2 Migration Guide](https://docs.medusajs.com/learn/introduction/from-v1-to-v2)
- [Dev Containers Documentation](https://code.visualstudio.com/docs/devcontainers/containers)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:
1. Check the [MedusaJS troubleshooting guide](https://docs.medusajs.com/resources/troubleshooting)
2. Review the container logs
3. Open an issue in this repository

---

Built with ❤️ using MedusaJS v2
