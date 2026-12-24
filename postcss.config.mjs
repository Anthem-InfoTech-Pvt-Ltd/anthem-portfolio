const config = {
  plugins: [
    "@tailwindcss/postcss",
    ...(process.env.NODE_ENV === "production" ? ["./scripts/postcss-purge-bootstrap.cjs"] : []),
  ],
};

export default config;
