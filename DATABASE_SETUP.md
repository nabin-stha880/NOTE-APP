# Database setup

This API uses MongoDB through Mongoose. Install MongoDB Community Edition locally, or create a free MongoDB Atlas cluster.

## Local MongoDB

Start the MongoDB service, then use this connection string in a root `.env` file:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/todo_api
NODE_ENV=development
```

On Windows, the service can usually be started from **Services** as **MongoDB Server**. If you installed MongoDB without a service, run `mongod` in a separate terminal.

## MongoDB Atlas

Create a cluster, create a database user, allow your current IP address under Network Access, and copy the driver connection string. Put it in `MONGODB_URI`; never commit it. Replace the password placeholder before running the API.

## Run and verify

1. Copy `.env.example` to `.env` and set `MONGODB_URI`.
2. Run `npm install` and then `npm run dev`.
3. The terminal should log `MongoDB connected: ...` before `Server listening on port 5000`.
4. Request `GET http://localhost:5000/api/health` and expect HTTP 200.

## Common problems

- **Connection refused:** MongoDB is not running, or the port in the URI is wrong.
- **Authentication failed:** check the Atlas username/password and URL-encode special password characters.
- **Server exits before listening:** `MONGODB_URI` is missing or MongoDB cannot be reached. The API intentionally does not start without a database connection.
- **Atlas timeout:** add your current IP address to Atlas Network Access.

Use the supplied Postman collection or `api.http` to create and test tasks after the connection succeeds.
